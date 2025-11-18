import os
import json
import logging
import base64
import boto3
import psycopg2
from datetime import datetime, timedelta

logger = logging.getLogger()
logger.setLevel(logging.INFO)

# Variáveis de ambiente que serão configuradas na Lambda
QUEUE_URL = os.getenv('QUEUE_URL')
RDS_PROXY_HOST = os.getenv('RDS_PROXY_HOST')
DB_NAME = os.getenv('DB_NAME')
DB_USER = os.getenv('DB_USER')
DB_PASSWORD = os.getenv('DB_PASSWORD')

sqs_client = boto3.client('sqs')
rds_client = boto3.client('rds')

try:

    conn = psycopg2.connect(
        host=RDS_PROXY_HOST,
        dbname=DB_NAME,
        user=DB_USER,
        password=DB_PASSWORD,
        connect_timeout=5
    )
except psycopg2.Error as e:
    logger.error(f"Erro ao conectar ao banco de dados: {e}")
    raise e

logger.info("Conexão com o banco de dados estabelecida com sucesso.")

def lambda_handler(event, context):
    
    logger.info(f"Recebido evento com {len(event.get('messages', []))} mensagens.")
    
    for record in event['Records']:
        try:
            print(f"{record=}")

            message_body = json.loads(record['body'])
            
            print(f"{message_body=}")

            sentiment_score = message_body.get('overall_sentiment_score')
            sentiment_label = message_body.get('overall_sentiment_label')
            confidence = message_body.get('overall_confidence')
            protocol = message_body.get('source_key', None)
            id_atendimento = message_body.get('source_bucket', '') + '/' + message_body.get('source_key', '')
            
            if not protocol or id_atendimento == '/':
                logger.warning("Mensagem ignorada devido à falta de 'protocol' ou 'id_atendimento'.")
                continue

            # Atualiza o banco de dados com os novos dados
            with conn.cursor() as cur:
                cur.execute( 
                    """
                    UPDATE atendimento
                    SET 
                        score_sentimento = %s,
                        conf_sentimento = %s,
                        label_sentimento = %s,
                        status = 'Analisado'
                    WHERE 
                        protocolo = %s;
                    """,
                    (sentiment_score, confidence, sentiment_label, protocol)
                )
                logger.info(f"Atendimento {protocol} atualizado no banco de dados.")

            
        except (json.JSONDecodeError, KeyError) as e:
            logger.error(f"Erro ao processar uma mensagem individual (mal formada): {e}")
            # Continua o loop para tentar processar as outras mensagens
            continue

        conn.commit()
        logger.info("Commit realizado para todas as mensagens bem-sucedidas.")