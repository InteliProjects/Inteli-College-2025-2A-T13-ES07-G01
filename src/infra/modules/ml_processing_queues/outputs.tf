# ----------------------------
# Outputs
# ----------------------------
output "sns_topic_arn" {
  value = aws_sns_topic.transcriptions_topic.arn
}

output "queues_arns" {
  value = {
    qualidade_queue  = aws_sqs_queue.nlp_qualidade_queue.arn
    qualidade_dlq    = aws_sqs_queue.nlp_qualidade_dlq.arn
    sentimento_queue = aws_sqs_queue.nlp_sentimento_queue.arn
    sentimento_dlq   = aws_sqs_queue.nlp_sentimento_dlq.arn
  }
}