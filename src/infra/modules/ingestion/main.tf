# ----------------------------
# Buckets S3 (Armazenamento)
# ----------------------------
resource "aws_s3_bucket" "audio_files" {
  bucket = "${var.project_name}-audio-files"
}

resource "aws_s3_bucket_acl" "audio_files_acl" {
  bucket = aws_s3_bucket.audio_files.id
  acl    = "private"
}

resource "aws_s3_bucket" "transcription_text" {
  bucket = "${var.project_name}-transcription-text"
}

resource "aws_s3_bucket_acl" "transcription_text_acl" {
  bucket = aws_s3_bucket.transcription_text.id
  acl    = "private"
}

# ----------------------------
# SQS Queues (Filas de Desacoplamento)
# ----------------------------

# 1. Fila para notificar a busca da transcrição
resource "aws_sqs_queue" "fetch_transcription_queue" {
  name = "${var.project_name}-fetch-transcription-queue"
  delay_seconds = 30
  receive_wait_time_seconds = 10
}

# ----------------------------
# IAM Role e Policy (Permissões para Lambdas)
# ----------------------------

# Permissão básica para execução da Lambda e CloudWatch Logs
data "aws_iam_policy_document" "lambda_assume_role" {
  statement {
    effect  = "Allow"
    actions = ["sts:AssumeRole"]
    principals {
      type        = "Service"
      identifiers = ["lambda.amazonaws.com"]
    }
  }
}

resource "aws_iam_role" "transcription_role" {
  name               = "${var.project_name}-transcription-role"
  assume_role_policy = data.aws_iam_policy_document.lambda_assume_role.json
}

# Policy que dá permissão total sobre os recursos desta fase
resource "aws_iam_policy" "transcription_policy" {
  name        = "${var.project_name}-transcription-policy"
  description = "Permissões para Lambdas de Iniciar e Buscar Transcrição"

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      # Permissão para CloudWatch Logs
      {
        Effect   = "Allow"
        Action   = [
          "logs:CreateLogGroup",
          "logs:CreateLogStream",
          "logs:PutLogEvents",
        ]
        Resource = "*"
      },
      # Permissão S3 (leitura do áudio, escrita da transcrição)
      {
        Effect   = "Allow"
        Action   = [
          "s3:GetObject",
          "s3:PutObject",
          "s3:PutObjectAcl",
        ]
        Resource = [
          "${aws_s3_bucket.audio_files.arn}/*",
          "${aws_s3_bucket.transcription_text.arn}/*",
        ]
      },
      # Permissão SQS (enviar e ler mensagens)
      {
        Effect   = "Allow"
        Action   = [
          "sqs:SendMessage",
          "sqs:ReceiveMessage",
          "sqs:DeleteMessage",
        ]
        Resource = [aws_sqs_queue.fetch_transcription_queue.arn]
      },
      # Permissão para o serviço de Transcrição Externa
      {
        Effect   = "Allow"
        Action   = [
          "lambda:InvokeFunction"
        ]
        Resource = "*"
      },
    ]
  })
}

resource "aws_iam_role_policy_attachment" "transcription_attach" {
  role       = aws_iam_role.transcription_role.name
  policy_arn = aws_iam_policy.transcription_policy.arn
}

# ----------------------------
# Lambda Functions (Orquestração)
# ----------------------------

# 1. Função para Iniciar Transcrição
resource "aws_lambda_function" "start_transcription" {
  function_name    = "${var.project_name}-start-transcription"
  handler          = "lambda_function.lambda_handler"
  runtime          = var.lambda_runtime
  role             = aws_iam_role.transcription_role.arn
  # O caminho do .zip será fornecido pelo script de deploy.sh
  filename         = "${var.lambda_build_path}/start-transcription.zip"
  source_code_hash = filebase64sha256("${var.lambda_build_path}/start-transcription.zip")
  timeout          = 30
}

# 2. Função para Buscar Transcrição
resource "aws_lambda_function" "fetch_transcription" {
  function_name    = "${var.project_name}-fetch-transcription"
  handler          = "lambda_function.lambda_handler"
  runtime          = var.lambda_runtime
  role             = aws_iam_role.transcription_role.arn
  # O caminho do .zip será fornecido pelo script de deploy.sh
  filename         = "${var.lambda_build_path}/fetch-transcription.zip"
  source_code_hash = filebase64sha256("${var.lambda_build_path}/fetch-transcription.zip")
  timeout          = 60
}

# ----------------------------
# Triggers / Event Sources
# ----------------------------

# 1. Trigger S3 para Lambda de Iniciar Transcrição
resource "aws_s3_bucket_notification" "s3_trigger_audio" {
  bucket = aws_s3_bucket.audio_files.id

  lambda_function {
    lambda_function_arn = aws_lambda_function.start_transcription.arn
    events              = ["s3:ObjectCreated:*"]
  }
}

# Permissão para o S3 chamar a Lambda
resource "aws_lambda_permission" "allow_s3_to_call_start" {
  statement_id  = "AllowExecutionFromS3"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.start_transcription.function_name
  principal     = "s3.amazonaws.com"
  source_arn    = aws_s3_bucket.audio_files.arn
}

# 2. Trigger SQS para Lambda de Buscar Transcrição
resource "aws_lambda_event_source_mapping" "sqs_trigger_fetch" {
  event_source_arn = aws_sqs_queue.fetch_transcription_queue.arn
  function_name    = aws_lambda_function.fetch_transcription.arn
  batch_size       = 1 # Processa uma mensagem por vez para evitar complexidade
}