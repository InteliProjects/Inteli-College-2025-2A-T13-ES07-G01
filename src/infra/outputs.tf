# ----------------------------
# Outputs Globais
# ----------------------------

# Saídas da Fase I (Ingestão)
output "transcription_bucket_name" {
  description = "Nome do S3 bucket para fazer upload das transcrições dos áudios."
  value       = module.ingestion.transcription_bucket_name
}

# Saídas da Fase II (ML Queues)
output "nlp_qualidade_queue_arn" {
  description = "ARN da fila SQS para jobs de análise de qualidade NLP."
  value       = module.ml_processing_queues.queues_arns.qualidade_queue
}

output "nlp_sentimento_queue_arn" {
  description = "ARN da fila SQS para jobs de análise de sentimento NLP."
  value       = module.ml_processing_queues.queues_arns.sentimento_queue
}

# Saídas da Fase III (Web e API)
# (Este output seria adicionado quando você criar o módulo da Fase III)
/*
output "api_gateway_url" {
  description = "URL do endpoint do API Gateway para acesso ao front-end."
  value       = module.api_web.api_gateway_url
}
*/