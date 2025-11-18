# ----------------------------
# SQS Queues
# ----------------------------
resource "aws_sqs_queue" "nlp_qualidade_queue" {
  name = "nlp-qualidade-queue"
}

resource "aws_sqs_queue" "nlp_sentimento_queue" {
  name = "nlp-sentimento-queue"
}

resource "aws_sqs_queue" "nlp_qualidade_dlq" {
  name = "nlp-qualidade-dlq"
}

resource "aws_sqs_queue" "nlp_sentimento_dlq" {
  name = "nlp-sentimento-dlq"
}

# ----------------------------
# SNS Topic
# ----------------------------
resource "aws_sns_topic" "transcriptions_topic" {
  name = "transcriptions-topic"
}

# ----------------------------
# SNS Topic Subscriptions
# ----------------------------
resource "aws_sns_topic_subscription" "nlp_qualidade_subscription" {
  topic_arn = aws_sns_topic.transcriptions_topic.arn
  protocol  = "sqs"
  endpoint  = aws_sqs_queue.nlp_qualidade_queue.arn
}

resource "aws_sns_topic_subscription" "nlp_sentimento_subscription" {
  topic_arn = aws_sns_topic.transcriptions_topic.arn
  protocol  = "sqs"
  endpoint  = aws_sqs_queue.nlp_sentimento_queue.arn
}

# ----------------------------
# S3 Bucket Notification
# ----------------------------
resource "aws_s3_bucket_notification" "transcriptions_notifications" {
  bucket = "${var.bucket_name}"

  topic {
    topic_arn = aws_sns_topic.transcriptions_topic.arn
    events    = ["s3:ObjectCreated:*"]
    id        = "transcription-upload-to-sns"
  }

  depends_on = [
    aws_sns_topic_subscription.nlp_qualidade_subscription,
    aws_sns_topic_subscription.nlp_sentimento_subscription
  ]
}