variable "aws_region" {
  description = "A região da AWS onde os recursos serão criados."
  type = string
  default = "us-east-2"
}

variable "audio_bucket_name" {
  description = "Nome do bucket S3 para os arquivos de áudio."
  type = string
  default = "myawsbucket-audio-files"
}

variable "transcriptions_bucket_name" {
  description = "Nome do bucket S3 para as transcrições dos áudios."
  type = string
  default = "myawsbucket-transcriptions"
}

variable "sqs_transcriptions_queue_name" {
  description = "Nome da fila SQS para publicar os identificadores das transcrições."
  type = string
  default = "transcriptions_queue"
}

variable "sqs_delay_seconds" {
  description = "Atraso na entrega das mensagens na fila."
  type = number
  default = 15
}