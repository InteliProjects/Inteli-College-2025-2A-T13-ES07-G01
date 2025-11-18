import json
import boto3
import base64
import os
from datetime import datetime

s3 = boto3.client('s3')
BUCKET_NAME = os.environ.get('BUCKET_NAME', 'myawsbucket-audio-files')

def lambda_handler(event, context):
    try:
        print("Evento recebido:", json.dumps(event))

        # O API Gateway envia o arquivo em Base64
        body = event.get('body')
        if event.get("isBase64Encoded"):
            print("Arquivo recebido em Base64, iniciando decode...")
            file_content = base64.b64decode(body)
        else:
            print("Arquivo NÃO está em Base64.")
            return {
                "statusCode": 400,
                "body": json.dumps({"message": "Arquivo não está em Base64"})
            }

        # Nome do arquivo único
        filename = f"audio_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}.wav"
        print(f"Nome do arquivo gerado: {filename}")

        # Upload para o S3
        print(f"Iniciando upload para o bucket {BUCKET_NAME}...")
        s3.put_object(
            Bucket=BUCKET_NAME,
            Key=filename,
            Body=file_content,
            ContentType="audio/wav"
        )
        print("Upload finalizado com sucesso!")

        return {
            "statusCode": 200,
            "body": json.dumps({
                "message": "Upload realizado com sucesso!",
                "file_url": f"s3://{BUCKET_NAME}/{filename}"
            })
        }

    except Exception as e:
        print("Erro capturado:", str(e))  # <-- LOG DE ERRO
        return {
            "statusCode": 500,
            "body": json.dumps({"error": str(e)})
        }