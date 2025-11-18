import io
import json
import boto3
import requests
import os
import logging

TRANSCRIPT_ENDPOINT = os.environ["TRANSCRIPT_ENDPOINT"]
ASSEMBLY_KEY = os.environ["ASSEMBLY_KEY"]
BUCKET_NAME = os.environ["BUCKET_NAME"]
QUEUE_URL = os.environ["QUEUE_URL"]

# Configuração de logging
logger = logging.getLogger()
logger.setLevel(logging.INFO)

# Configuração de clientes
s3_client = boto3.client("s3")
sqs_client = boto3.client("sqs")

def format_transcript(dados_json: json) -> str:
    words = dados_json.get('words', [])
    if not words:
        return "Nenhuma palavra encontrada para transcrição."

    falas_formatadas = []
    
    # Inicia com o primeiro speaker e a primeira palavra
    speaker_atual = words[0]['speaker']
    fala_atual = words[0]['text']

    # Itera sobre o restante das palavras
    for i in range(1, len(words)):
        palavra = words[i]
        
        # Se o speaker mudou, salva a fala anterior e inicia uma nova
        if palavra['speaker'] != speaker_atual:
            falas_formatadas.append(f"Speaker {speaker_atual}: {fala_atual}")
            speaker_atual = palavra['speaker']
            fala_atual = palavra['text']
        else:
            # Caso contrário, adiciona a palavra à fala atual
            fala_atual += " " + palavra['text']

    # Adiciona a última fala ao resultado final (após o loop)
    falas_formatadas.append(f"Speaker {speaker_atual}: {fala_atual}")

    return "\n".join(falas_formatadas)


def lambda_handler(event, context):

    try:
        message_body = event["Records"][0]["body"]

        message_body = json.loads(message_body)

        file_name = message_body["original_s3_key"]
        transcript_id = message_body["transcript_id"]
        receipt_handle = event["Records"][0]["receiptHandle"]

        transcript_endpoint = TRANSCRIPT_ENDPOINT + '/' + transcript_id
        
        headers = {
            "authorization": ASSEMBLY_KEY,
            "content-type": "application/json"
        }

        response = requests.get(transcript_endpoint, headers=headers)

        transcript = format_transcript(response.json())

        bytes_buffer = io.BytesIO(transcript.encode('utf-8'))

        file_name = file_name.replace(".mp3", ".txt")
        file_name = file_name.replace(".m4a", ".txt")
        file_name = file_name.replace(".mp4a", ".txt")


        s3_client.upload_fileobj(
            Fileobj=bytes_buffer,
            Bucket=BUCKET_NAME,
            Key=file_name
        )

        logger.info(f"Arquivo '{file_name}' salvo com sucesso no bucket '{BUCKET_NAME}'.")

        sqs_client.delete_message(
            QueueUrl=QUEUE_URL,
            ReceiptHandle=receipt_handle
        )

        logger.info(f"Mensagem apagada com sucesso. ReceiptHandle={receipt_handle}")

        return {
            'statusCode': 200,
            'body': json.dumps("Arquivo de texto criado e salvo com sucesso no S3.")
        }

    except Exception as e:
        print(f"Ocorreu um erro ao salvar o arquivo no S3: {e}")
        return {
            "statusCode": 500,
            "body": json.dumps(f"Erro ao salvar arquivo: {str(e)}")
        }