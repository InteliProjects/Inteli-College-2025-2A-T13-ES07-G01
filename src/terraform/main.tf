# Define o provedor AWS
provider "aws" {
  region = "us-east-2"
}

# --- Data Sources (para obter informações de arquivos locais) ---
# A ordem é importante: eles vêm antes dos recursos que os usam.
data "local_file" "call_fn_zip" {
  filename = "../services/audio_transcription_lambda/call_assemblyai_function.zip"
}

data "local_file" "fetch_fn_zip" {
  filename = "../services/transcription_fetch_lambda/fetch_assemblyai_function.zip"
}

# --- Variáveis Locais (para reutilizar valores) ---
# O 'locals' deve vir depois dos 'data' sources.
locals {
  call_fn_hash = data.local_file.call_fn_zip.content_base64sha256
  fetch_fn_hash = data.local_file.fetch_fn_zip.content_base64sha256
}

# --- Recursos (a ordem de criação é importante) ---

# 1. Recursos S3 e SQS (dependências de outras partes)
resource "aws_s3_bucket" "audio_bucket" {
  bucket = var.audio_bucket_name
}

resource "aws_s3_bucket" "transcription_bucket" {
  bucket = var.transcriptions_bucket_name
}

resource "aws_sqs_queue" "transcriptions_queue" {
  name = var.sqs_transcriptions_queue_name
  delay_seconds = var.sqs_delay_seconds
  message_retention_seconds = 259200
  visibility_timeout_seconds = 60
}

# 2. IAM Roles (devem ser criadas antes das Lambdas que as usam)
resource "aws_iam_role" "call_assemblyai_api_role" {
  name = "call-assemblyai-api-fn-role"
  assume_role_policy = jsonencode({
    # ... política de assume_role está correta
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": "sts:AssumeRole",
            "Principal": {
                "Service": "lambda.amazonaws.com"
            }
        }
    ]
  })
}

resource "aws_iam_role" "get_transcription_role" {
  name = "get_transcription-fn-role"
  assume_role_policy = jsonencode({
    # ... política de assume_role está correta
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": "sts:AssumeRole",
            "Principal": {
                "Service": "lambda.amazonaws.com"
            }
        }
    ]
  })
}

# 3. Funções Lambda (dependem das roles e dos arquivos)
resource "aws_lambda_function" "call_assemblyai_api_function" {
  function_name = "call_transcription_api_function"
  role = aws_iam_role.call_assemblyai_api_role.arn # Referência correta ao ARN da role
  
  filename         = data.local_file.call_fn_zip.filename # Usa o nome do arquivo do data source
  source_code_hash = local.call_fn_hash # Usa o hash do local
  
  handler = "lambda_function.lambda_handler" # Handler da sua função
  runtime = "python3.12" # Verifique sua versão do Python
}

resource "aws_lambda_function" "get_transcription_function" {
  function_name = "fetch_transcription_function"
  role = aws_iam_role.get_transcription_role.arn # Referência correta ao ARN da role
  
  filename         = data.local_file.fetch_fn_zip.filename
  source_code_hash = local.fetch_fn_hash
  
  handler = "lambda_function.lambda_handler" # Handler da sua função
  runtime = "python3.12" # Verifique sua versão do Python
}

# 4. Políticas de Permissão (Podem ser anexadas separadamente para maior clareza)
resource "aws_iam_role_policy" "call_fn_policy" {
  name = "call-fn-policy"
  role = aws_iam_role.call_assemblyai_api_role.id

  policy = jsonencode({
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": [
                "s3:PutObject",
                "s3:GetObject"
            ],
            "Resource": [
                "${aws_s3_bucket.audio_bucket.arn}/*",
                "${aws_s3_bucket.transcription_bucket.arn}/*"
            ]
        },
        {
            "Effect": "Allow",
            "Action": "sqs:SendMessage",
            "Resource": aws_sqs_queue.transcriptions_queue.arn
        },
        {
            "Effect": "Allow",
            "Action": [
                "logs:CreateLogGroup",
                "logs:CreateLogStream",
                "logs:PutLogEvents"
            ],
            "Resource": "arn:aws:logs:us-east-2:478067375033:log-group:/aws/lambda/call-assemblyai-api-fn:*"
        }
    ]
  })
}

resource "aws_iam_role_policy" "fetch_fn_policy" {
  name = "fetch-fn-policy"
  role = aws_iam_role.get_transcription_role.id

  policy = jsonencode({
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": [
                "s3:PutObject"
            ],
            "Resource": "${aws_s3_bucket.transcription_bucket.arn}/*"
        },
        {
            "Effect": "Allow",
            "Action": [
                "sqs:ReceiveMessage",
                "sqs:DeleteMessage"
            ],
            "Resource": aws_sqs_queue.transcriptions_queue.arn
        },
        {
            "Effect": "Allow",
            "Action": [
                "logs:CreateLogGroup",
                "logs:CreateLogStream",
                "logs:PutLogEvents"
            ],
            "Resource": "arn:aws:logs:us-east-2:478067375033:log-group:/aws/lambda/get-transcription-lambda-function:*"
        }
    ]
  })
}