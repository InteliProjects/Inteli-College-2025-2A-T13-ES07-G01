# Usar imagem PyTorch pronta (já tem torch)
FROM pytorch/pytorch:2.8.0-cuda12.9-cudnn9-runtime

WORKDIR /app

USER root
# ferramentas básicas
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    ca-certificates \
 && rm -rf /var/lib/apt/lists/*

# copiar requirements primeiro (cache)
COPY requirements.txt .

# garantir pip/setuptools/wheel e instalar pacotes problemáticos antes
RUN python -m pip install --upgrade pip setuptools wheel && \
    python -m pip install --no-cache-dir python-multipart protobuf && \
    python -m pip install --no-cache-dir -r requirements.txt

# copiar código da API
COPY app ./app

EXPOSE 8000

# evitar buffering (melhor logs)
ENV PYTHONUNBUFFERED=1

# comando para rodar FastAPI
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--loop", "uvloop", "--http", "httptools"]
