FROM pytorch/pytorch:2.8.0-cpu

# Definir diretório de trabalho
WORKDIR /app

# Copiar apenas requirements primeiro (boa prática de cache)
COPY requirements.txt .

# Instalar dependências adicionais (Torch já vem instalado!)
RUN pip install --no-cache-dir -r requirements.txt

# Copiar código da aplicação
COPY . .

# Expor porta da API
EXPOSE 8000

# Comando padrão
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
