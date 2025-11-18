import os
import psycopg2
import json
from psycopg2.extras import RealDictCursor
from dotenv import load_dotenv
from datetime import datetime, timedelta

# Carrega as variáveis de ambiente do arquivo .env
load_dotenv()

# Configuração do Banco de Dados
DB_HOST = os.getenv('DB_HOST')
DB_PORT = os.getenv('DB_PORT')
DB_NAME = os.getenv('DB_NAME')
DB_USER = os.getenv('DB_USER')
DB_PASSWORD = os.getenv('DB_PASSWORD')

def get_db_connection():
    """Cria e retorna uma nova conexão com o banco de dados."""
    try:
        conn = psycopg2.connect(
            host=DB_HOST,
            port=DB_PORT,
            dbname=DB_NAME,
            user=DB_USER,
            password=DB_PASSWORD
        )
        return conn
    except psycopg2.Error as e:
        print(f"Erro ao conectar ao PostgreSQL: {e}")
        return None

# CRUD para a tabela 'atendimento'

def create_atendimento(protocolo, id_cliente, id_atendente, id_categoria, time_inicio, duracao):
    """Cria um novo registro de atendimento no banco de dados."""
    sql = """
        INSERT INTO atendimento (protocolo, id_cliente, id_atendente, id_categoria, time_inicio, duracao)
        VALUES (%s, %s, %s, %s, %s, %s) RETURNING id_atendimento;
    """
    conn = get_db_connection()
    new_id = None
    if conn:
        try:
            with conn.cursor() as cur:
                cur.execute(sql, (protocolo, id_cliente, id_atendente, id_categoria, time_inicio, duracao))
                new_id = cur.fetchone()[0]
                conn.commit()
                print(f"CREATE: Atendimento '{protocolo}' criado com ID: {new_id}")
        except psycopg2.Error as e:
            print(f"Erro no CREATE: {e}")
            conn.rollback()
        finally:
            conn.close()
    return new_id

def get_atendimento_by_protocolo(protocolo):
    """Lê um registro de atendimento pelo seu protocolo."""
    sql = "SELECT * FROM relatorio_geral_atendimentos WHERE protocolo = %s;"
    conn = get_db_connection()
    atendimento = None
    if conn:
        try:
            with conn.cursor(cursor_factory=RealDictCursor) as cur:
                cur.execute(sql, (protocolo,))
                atendimento = cur.fetchone()
                if not atendimento:
                    print(f"READ: Atendimento '{protocolo}' não encontrado.")
        except psycopg2.Error as e:
            print(f"Erro no READ: {e}")
        finally:
            conn.close()
    return atendimento

def update_atendimento_status(protocolo, novo_status):
    """Atualiza o status de um registro de atendimento."""
    sql = "UPDATE atendimento SET status = %s WHERE protocolo = %s;"
    conn = get_db_connection()
    rows_affected = 0
    if conn:
        try:
            with conn.cursor() as cur:
                cur.execute(sql, (novo_status, protocolo))
                rows_affected = cur.rowcount
                conn.commit()
                if rows_affected > 0:
                    print(f"UPDATE: Status do atendimento '{protocolo}' atualizado para '{novo_status}'.")
        except psycopg2.Error as e:
            print(f"Erro no UPDATE: {e}")
            conn.rollback()
        finally:
            conn.close()
    return rows_affected

def delete_atendimento(protocolo):
    """Deleta um registro de atendimento pelo seu protocolo."""
    sql = "DELETE FROM atendimento WHERE protocolo = %s;"
    conn = get_db_connection()
    rows_affected = 0
    if conn:
        try:
            with conn.cursor() as cur:
                cur.execute(sql, (protocolo,))
                rows_affected = cur.rowcount
                conn.commit()
                if rows_affected > 0:
                    print(f"DELETE: Atendimento '{protocolo}' deletado.")
        except psycopg2.Error as e:
            print(f"Erro no DELETE: {e}")
            conn.rollback()
        finally:
            conn.close()
    return rows_affected

# CRUD para outras tabelas 

def create_atendente(nome):
    """Cria um novo atendente."""
    sql = "INSERT INTO atendente (nome) VALUES (%s) RETURNING id_atendente;"
    conn = get_db_connection()
    new_id = None
    if conn:
        try:
            with conn.cursor() as cur:
                cur.execute(sql, (nome,))
                new_id = cur.fetchone()[0]
                conn.commit()
                print(f"CREATE: Atendente '{nome}' criado com ID: {new_id}")
        finally:
            conn.close()
    return new_id

def create_categoria(descricao_categoria, qtde_criterios):
    """Cria uma nova categoria."""
    sql = "INSERT INTO categoria (descricao_categoria, qtde_criterios) VALUES (%s, %s) RETURNING id_categoria;"
    conn = get_db_connection()
    new_id = None
    if conn:
        try:
            with conn.cursor() as cur:
                cur.execute(sql, (descricao_categoria, qtde_criterios))
                new_id = cur.fetchone()[0]
                conn.commit()
                print(f"CREATE: Categoria '{descricao_categoria}' criada com ID: {new_id}")
        except psycopg2.Error as e:
            print(f"Erro no CREATE categoria: {e}")
            conn.rollback()
        finally:
            conn.close()
    return new_id

def get_categoria_by_id(id_categoria):
    """Lê uma categoria pelo seu ID."""
    sql = "SELECT * FROM categoria WHERE id_categoria = %s;"
    conn = get_db_connection()
    categoria = None
    if conn:
        try:
            with conn.cursor(cursor_factory=RealDictCursor) as cur:
                cur.execute(sql, (id_categoria,))
                categoria = cur.fetchone()
                if not categoria:
                    print(f"READ: Categoria com ID '{id_categoria}' não encontrada.")
        except psycopg2.Error as e:
            print(f"Erro no READ categoria: {e}")
        finally:
            conn.close()
    return categoria

def get_all_categorias():
    """Lê todas as categorias."""
    sql = "SELECT * FROM categoria ORDER BY id_categoria;"
    conn = get_db_connection()
    categorias = []
    if conn:
        try:
            with conn.cursor(cursor_factory=RealDictCursor) as cur:
                cur.execute(sql)
                categorias = cur.fetchall()
                print(f"READ: Encontradas {len(categorias)} categorias.")
        except psycopg2.Error as e:
            print(f"Erro no READ categorias: {e}")
        finally:
            conn.close()
    return categorias

def update_categoria(id_categoria, descricao_categoria=None, qtde_criterios=None):
    """Atualiza uma categoria."""
    params = []
    sql = "UPDATE categoria SET"
    updates = []
    
    if descricao_categoria is not None:
        updates.append(" descricao_categoria = %s")
        params.append(descricao_categoria)
    if qtde_criterios is not None:
        updates.append(" qtde_criterios = %s")
        params.append(qtde_criterios)
    
    if not updates:
        print("UPDATE: Nenhum campo para atualizar.")
        return 0
    
    sql += ",".join(updates) + " WHERE id_categoria = %s;"
    params.append(id_categoria)
    
    conn = get_db_connection()
    rows_affected = 0
    if conn:
        try:
            with conn.cursor() as cur:
                cur.execute(sql, tuple(params))
                rows_affected = cur.rowcount
                conn.commit()
                if rows_affected > 0:
                    print(f"UPDATE: Categoria ID '{id_categoria}' atualizada.")
        except psycopg2.Error as e:
            print(f"Erro no UPDATE categoria: {e}")
            conn.rollback()
        finally:
            conn.close()
    return rows_affected

def delete_categoria(id_categoria):
    """Deleta uma categoria pelo seu ID."""
    sql = "DELETE FROM categoria WHERE id_categoria = %s;"
    conn = get_db_connection()
    rows_affected = 0
    if conn:
        try:
            with conn.cursor() as cur:
                cur.execute(sql, (id_categoria,))
                rows_affected = cur.rowcount
                conn.commit()
                if rows_affected > 0:
                    print(f"DELETE: Categoria ID '{id_categoria}' deletada.")
        except psycopg2.Error as e:
            print(f"Erro no DELETE categoria: {e}")
            conn.rollback()
        finally:
            conn.close()
    return rows_affected

# CRUD para a tabela 'cliente'

def create_cliente():
    """Cria um novo cliente."""
    sql = "INSERT INTO cliente DEFAULT VALUES RETURNING id_cliente;"
    conn = get_db_connection()
    new_id = None
    if conn:
        try:
            with conn.cursor() as cur:
                cur.execute(sql)
                new_id = cur.fetchone()[0]
                conn.commit()
                print(f"CREATE: Cliente criado com ID: {new_id}")
        except psycopg2.Error as e:
            print(f"Erro no CREATE cliente: {e}")
            conn.rollback()
        finally:
            conn.close()
    return new_id

def get_cliente_by_id(id_cliente):
    """Lê um cliente pelo seu ID."""
    sql = "SELECT * FROM cliente WHERE id_cliente = %s;"
    conn = get_db_connection()
    cliente = None
    if conn:
        try:
            with conn.cursor(cursor_factory=RealDictCursor) as cur:
                cur.execute(sql, (id_cliente,))
                cliente = cur.fetchone()
                if not cliente:
                    print(f"READ: Cliente com ID '{id_cliente}' não encontrado.")
        except psycopg2.Error as e:
            print(f"Erro no READ cliente: {e}")
        finally:
            conn.close()
    return cliente

def get_all_clientes():
    """Lê todos os clientes."""
    sql = "SELECT * FROM cliente ORDER BY id_cliente;"
    conn = get_db_connection()
    clientes = []
    if conn:
        try:
            with conn.cursor(cursor_factory=RealDictCursor) as cur:
                cur.execute(sql)
                clientes = cur.fetchall()
                print(f"READ: Encontrados {len(clientes)} clientes.")
        except psycopg2.Error as e:
            print(f"Erro no READ clientes: {e}")
        finally:
            conn.close()
    return clientes

def delete_cliente(id_cliente):
    """Deleta um cliente pelo seu ID."""
    sql = "DELETE FROM cliente WHERE id_cliente = %s;"
    conn = get_db_connection()
    rows_affected = 0
    if conn:
        try:
            with conn.cursor() as cur:
                cur.execute(sql, (id_cliente,))
                rows_affected = cur.rowcount
                conn.commit()
                if rows_affected > 0:
                    print(f"DELETE: Cliente ID '{id_cliente}' deletado.")
        except psycopg2.Error as e:
            print(f"Erro no DELETE cliente: {e}")
            conn.rollback()
        finally:
            conn.close()
    return rows_affected

# Operações Avançadas e Integração

def get_atendimentos_filtrados(status=None, id_atendente=None, limit=50):
    """Busca uma lista de atendimentos com filtros opcionais para o dashboard."""
    params = []
    sql = "SELECT * FROM relatorio_geral_atendimentos WHERE 1=1"
    
    if status:
        sql += " AND status = %s"
        params.append(status)
    if id_atendente:
        sql += " AND id_atendente = %s"
        params.append(id_atendente)
        
    sql += " ORDER BY time_inicio DESC LIMIT %s;"
    params.append(limit)
    
    conn = get_db_connection()
    resultados = []
    if conn:
        try:
            with conn.cursor(cursor_factory=RealDictCursor) as cur:
                cur.execute(sql, tuple(params))
                resultados = cur.fetchall()
                print(f"READ: Encontrados {len(resultados)} atendimentos com os filtros aplicados.")
        finally:
            conn.close()
    return resultados

def chamar_procedure_processar(protocolo, score_q, conf_q, score_s, conf_s, detalhes_json):
    """Chama o Stored Procedure para processar um atendimento com dados da análise."""
    conn = get_db_connection()
    success = False
    if conn:
        try:
            with conn.cursor() as cur:
                # Converte o dicionário Python para uma string JSON antes de passar
                detalhes_str = json.dumps(detalhes_json)
                # Usar CALL diretamente em vez de callproc
                sql = "CALL processar_atendimento(%s, %s, %s, %s, %s, %s);"
                cur.execute(sql, (protocolo, score_q, conf_q, score_s, conf_s, detalhes_str))
                conn.commit()
                success = True
                print(f"PROCEDURE: 'processar_atendimento' executada para o protocolo '{protocolo}'.")
        except psycopg2.Error as e:
            print(f"Erro ao executar procedure: {e}")
            conn.rollback()
        finally:
            conn.close()
    return success

def chamar_procedure_registrar(protocolo, id_cliente, id_atendente, id_categoria, time_inicio, duracao):
    """Chama o Stored Procedure para registrar um novo atendimento."""
    conn = get_db_connection()
    success = False
    if conn:
        try:
            with conn.cursor() as cur:
                sql = "CALL registrar_novo_atendimento(%s, %s, %s, %s, %s, %s);"
                cur.execute(sql, (protocolo, id_cliente, id_atendente, id_categoria, time_inicio, duracao))
                conn.commit()
                success = True
                print(f"PROCEDURE: 'registrar_novo_atendimento' executada para o protocolo '{protocolo}'.")
        except psycopg2.Error as e:
            print(f"Erro ao executar procedure registrar: {e}")
            conn.rollback()
        finally:
            conn.close()
    return success

def chamar_procedure_marcar_erro(protocolo, mensagem_erro):
    """Chama o Stored Procedure para marcar um atendimento com erro."""
    conn = get_db_connection()
    success = False
    if conn:
        try:
            with conn.cursor() as cur:
                sql = "CALL marcar_atendimento_erro(%s, %s);"
                cur.execute(sql, (protocolo, mensagem_erro))
                conn.commit()
                success = True
                print(f"PROCEDURE: 'marcar_atendimento_erro' executada para o protocolo '{protocolo}'.")
        except psycopg2.Error as e:
            print(f"Erro ao executar procedure marcar erro: {e}")
            conn.rollback()
        finally:
            conn.close()
    return success

# Teste de Exemplo de Uso

if __name__ == '__main__':
    print(" Iniciando os Testes ")
    
    # Dados de teste
    protocolo_teste_crud = "TESTE-CRUD-123"
    protocolo_teste_proc = "TESTE-PROC-456"

    #  Teste do CRUD 
    print("\n[1] CRUD")
    create_atendimento(protocolo_teste_crud, 1, 1, 1, datetime.now(), timedelta(minutes=10))
    atendimento_lido = get_atendimento_by_protocolo(protocolo_teste_crud)
    print("--> Lido:", atendimento_lido)
    update_atendimento_status(protocolo_teste_crud, 'Concluído')
    delete_atendimento(protocolo_teste_crud)
    
    #  Teste de CRUD atendente
    print("\n[2] CRUD atendente")
    novo_atendente_id = create_atendente("Renan Teste")
    
    # Teste CRUD Categoria
    nova_categoria_id = create_categoria("Reclamação de Serviço", 5)
    categoria_lida = get_categoria_by_id(nova_categoria_id)
    print("--> Categoria criada:", categoria_lida)
    update_categoria(nova_categoria_id, descricao_categoria="Reclamação de Serviço Atualizada", qtde_criterios=6)
    
    # Teste CRUD Cliente
    novo_cliente_id = create_cliente()
    cliente_lido = get_cliente_by_id(novo_cliente_id)
    print("--> Cliente criado:", cliente_lido)

    #  Teste de Leitura Avançada 
    print("\n[3] Leitura para Dashboard")
    atendimentos_analisados = get_atendimentos_filtrados(status='Analisado', limit=5)
    print("--> 5 Últimos Analisados:", atendimentos_analisados)

    #  Teste de Integração com Stored Procedure 
    print("\n[4] Integração com Procedures")
    # Primeiro, criamos um atendimento para poder processá-lo usando a procedure
    success_registrar = chamar_procedure_registrar(protocolo_teste_proc, 2, 2, 2, datetime.now() - timedelta(hours=1), timedelta(minutes=7))
    if success_registrar:
        print("Registro via procedure realizado com sucesso!")
    
    # Agora, chamamos o procedure para processá-lo
    detalhes = {"saudacao": "ok", "verificacao": "falhou", "resolucao": "ok"}
    success_processar = chamar_procedure_processar(protocolo_teste_proc, 9.5, 98.0, 0.9, 99.5, detalhes)
    if success_processar:
        print("Processamento via procedure realizado com sucesso!")
    
    # Verificamos o resultado
    atendimento_processado = get_atendimento_by_protocolo(protocolo_teste_proc)
    print("--> Lido após procedure:", atendimento_processado)

    # Limpeza final
    delete_atendimento(protocolo_teste_proc)
    delete_categoria(nova_categoria_id)
    delete_cliente(novo_cliente_id)
    
    print("\n Teste Concluído ")
