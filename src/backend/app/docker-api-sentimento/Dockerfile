# --- Estágio 1: Builder ---
FROM python:3.11-slim AS builder

WORKDIR /app

COPY requirements.txt .

# Instala as dependências nos diretórios globais do sistema
# Ex: /usr/local/lib/python3.11/site-packages e /usr/local/bin
RUN pip install --no-cache-dir -r requirements.txt


# --- Estágio 2: Final ---
FROM python:3.11-slim

WORKDIR /app

# MUDANÇA 1: Copia as bibliotecas do local correto
COPY --from=builder /usr/local/lib/python3.11/site-packages /usr/local/lib/python3.11/site-packages

# MUDANÇA 2: Copia os executáveis do local correto
COPY --from=builder /usr/local/bin /usr/local/bin

# O comando ENV não é mais necessário, pois /usr/local/bin já está no PATH

# Copia o código da sua aplicação
COPY ./app ./app

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]