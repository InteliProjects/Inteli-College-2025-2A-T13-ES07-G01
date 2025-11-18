import os
import psycopg2
import random
import json
from dotenv import load_dotenv
from faker import Faker
from datetime import datetime, timedelta

# Carrega as variáveis de ambiente do arquivo .env
load_dotenv()

# --- CONFIGURAÇÃO DO BANCO DE DADOS ---
DB_HOST = os.getenv('DB_HOST')
DB_PORT = os.getenv('DB_PORT')
DB_NAME = os.getenv('DB_NAME')
DB_USER = os.getenv('DB_USER')
DB_PASSWORD = os.getenv('DB_PASSWORD')

# --- CONFIGURAÇÃO DOS DADOS MOCK ---
NUM_ATENDENTES = 100
NUM_CLIENTES = 300
NUM_ATENDIMENTOS = 500
PERCENTUAL_A_PROCESSAR = 0.5 

fake = Faker('pt_BR')

def populate_database():
    conn = None
    try:
        conn = psycopg2.connect(
            host=DB_HOST,
            port=DB_PORT,
            dbname=DB_NAME,
            user=DB_USER,
            password=DB_PASSWORD,
            sslmode='require'
        )
        
        with conn.cursor() as cur:
            print("Conectado com sucesso. Limpando tabelas...")
            cur.execute("TRUNCATE TABLE atendimento, cliente, atendente, categoria, log_status_atendimento RESTART IDENTITY CASCADE;")
            print("Tabelas limpas.")

            # --- ETAPA 2: INSERÇÃO NAS TABELAS DE APOIO ---
            atendentes = [f"{fake.first_name()} {fake.last_name()}" for _ in range(NUM_ATENDENTES)]
            cur.executemany("INSERT INTO atendente (nome) VALUES (%s);", [(name,) for name in atendentes])
            
            categorias = [
                ('Fatura e Pagamentos', 5), ('Religação de Gás', 7), ('Informação de Débitos', 4),
                ('Emergência (Vazamento)', 8), ('Instalação e Vistoria Técnica', 6), ('Dúvidas Gerais e Outros', 3)
            ]
            cur.executemany("INSERT INTO categoria (descricao_categoria, qtde_criterios) VALUES (%s, %s);", categorias)
            
            cur.execute(f"INSERT INTO cliente (id_cliente) SELECT generate_series(1, {NUM_CLIENTES});")
            print("Tabelas de apoio populadas.")

            # --- ETAPA 3: INSERÇÃO DE ATENDIMENTOS ---
            print(f"Iniciando inserção de {NUM_ATENDIMENTOS} atendimentos...")
            atendimentos_para_inserir = []
            for i in range(1, NUM_ATENDIMENTOS + 1):
                cliente_id = random.randint(1, NUM_CLIENTES)
                atendente_id = random.randint(1, NUM_ATENDENTES)
                categoria_id = random.randint(1, len(categorias))
                protocolo = f'FLAMA-{i:06d}-{fake.bothify("??##")}'
                time_inicio = fake.date_time_between(start_date='-90d', end_date='now')
                duracao = timedelta(minutes=random.randint(1, 30), seconds=random.randint(0, 59))
                
                status_roll = random.random()
                if status_roll < 0.60: status = 'Analisado'
                elif status_roll < 0.95: status = 'Em Processamento' 
                else: status = 'Erro'
                
                detalhes_qualidade = None
                if status == 'Analisado':
                    score_qualidade = round(random.uniform(3.0, 10.0), 2)
                    conf_qualidade = round(random.uniform(70.0, 100.0), 2)
                    score_sentimento = round(random.uniform(-1.0, 1.0), 2)
                    conf_sentimento = round(random.uniform(75.0, 100.0), 2)
                    detalhes_qualidade = json.dumps({"saudacao": "ok", "resolucao": "ok"})
                elif status == 'Erro':
                    score_qualidade, conf_qualidade, score_sentimento, conf_sentimento = None, None, None, None
                    detalhes_qualidade = 'Falha na análise: áudio inaudível.'
                else:
                    score_qualidade, conf_qualidade, score_sentimento, conf_sentimento = None, None, None, None

                atendimentos_para_inserir.append((
                    cliente_id, atendente_id, categoria_id, protocolo, time_inicio, duracao, status,
                    score_qualidade, conf_qualidade, score_sentimento, conf_sentimento, detalhes_qualidade
                ))
            
            insert_query = """INSERT INTO atendimento (id_cliente, id_atendente, id_categoria, protocolo, time_inicio, duracao, status,
                           score_qualidade, conf_qualidade, score_sentimento, conf_sentimento, detalhes_qualidade) 
                           VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s);"""
            cur.executemany(insert_query, atendimentos_para_inserir)
            print(f"{NUM_ATENDIMENTOS} atendimentos inseridos.")

            # --- ETAPA 4: SIMULAÇÃO DE PROCESSAMENTO (PARA GERAR LOGS) ---
            print("\nSimulando o processamento de ALGUNS atendimentos para gerar logs...")
            
            cur.execute("SELECT id_atendimento FROM atendimento WHERE status = 'Em Processamento'")
            todos_em_proc = cur.fetchall()
            
            num_a_processar = int(len(todos_em_proc) * PERCENTUAL_A_PROCESSAR)
            
            atendimentos_para_processar = random.sample(todos_em_proc, num_a_processar)

            if not atendimentos_para_processar:
                print("Nenhum atendimento 'Em Processamento' encontrado para simular.")
            else:
                for record in atendimentos_para_processar:
                    atendimento_id = record[0]
                    cur.execute("UPDATE atendimento SET status = 'Analisado' WHERE id_atendimento = %s;", (atendimento_id,))
                print(f"{len(atendimentos_para_processar)} atendimentos atualizados. A tabela de log foi populada.")

        conn.commit()
        print("\nPopulação do banco de dados concluída!")
        
    except psycopg2.Error as e:
        print(f"Erro ao interagir com o banco de dados: {e}")
        if conn: conn.rollback()
    finally:
        if conn is not None: conn.close()
        print("Conexão fechada.")

if __name__ == '__main__':
    populate_database()