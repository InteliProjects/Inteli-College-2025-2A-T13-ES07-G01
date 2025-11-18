variable "region" {
  default = "us-east-2"
}

variable "sns_topic_name" {
  default = "transcriptions-topic"
}

variable "bucket_name" {
  type = string
}

variable "queues" {
  default = {
    qualidade_queue  = "nlp-qualidade-queue"
    qualidade_dlq    = "nlp-qualidade-dlq"
    sentimento_queue = "nlp-sentimento-queue"
    sentimento_dlq   = "nlp-sentimento-dlq"
  }
}