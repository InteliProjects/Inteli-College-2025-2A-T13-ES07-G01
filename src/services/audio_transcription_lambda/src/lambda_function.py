import os
import json
import logging
import requests
import boto3
from botocore.exceptions import ClientError

# Configuração de logging
logger = logging.getLogger()
logger.setLevel(logging.INFO)

# Variáveis de ambiente
QUEUE_URL = os.environ["QUEUE_URL"]
TRANSCRIPT_ENDPOINT = os.environ["TRANSCRIPT_ENDPOINT"]
ASSEMBLY_KEY = os.environ["ASSEMBLY_KEY"]

# Configuração de clientes
sqs_client = boto3.client("sqs")
s3_client = boto3.client("s3")

def lambda_handler(event, context):
    """
    Função principal acionada pelo evento de upload do S3.
    """
    logger.info("Iniciando a função Lambda de processamento de áudio.")

    try:
        bucket_name = event["Records"][0]["s3"]["bucket"]["name"]
        object_name = event["Records"][0]["s3"]["object"]["key"]

        # 1. Gerar a URL de pré-assinatura do S3
        presigned_url = s3_client.generate_presigned_url(
            ClientMethod="get_object",
            Params={"Bucket": bucket_name, "Key": object_name},
            ExpiresIn=3600
        )
        logger.info(f"URL de pré-assinatura gerada: {presigned_url}")

        # 2. Chamar a API de transcrição
        headers = {
            "authorization": ASSEMBLY_KEY,
            "content-type": "application/json"
        }
        params = {
            "audio_url": presigned_url,
            "speaker_labels": True,
            "format_text": True,
            "punctuate": True,
            "language_code": "pt"
        }

        response_post = requests.post(TRANSCRIPT_ENDPOINT, json=params, headers=headers)
        response_post.raise_for_status()

        transcript_id = response_post.json()["id"]
        logger.info(f"Transcrição iniciada. ID: {transcript_id}")

        # 3. Persistir o ID na fila SQS
        message_body = json.dumps({
            "transcript_id": transcript_id,
            "original_s3_key": object_name
        })

        sqs_client.send_message(
            QueueUrl=QUEUE_URL,
            MessageBody=message_body
        )
        logger.info(f"Mensagem enviada para SQS com o ID de transcrição.")

        return {
            "statusCode": 200,
            "body": json.dumps("Solicitação de transcrição de áudio concluída.")
        }

    except ClientError as e:
        logger.error(f"Erro ao interagir com S3 ou SQS: {e}")
        raise
    except requests.exceptions.HTTPError as e:
        logger.error(f"Erro na API da AssemblyAI: {e}")
        raise
    except Exception as e:
        logger.error(f"Ocorreu um erro inesperado: {e}")
        raise