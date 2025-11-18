output "transcription_bucket_name" {
  description = "Nome do S3 bucket onde as transcrições em texto são armazenadas (input para a fase ML)."
  value       = aws_s3_bucket.transcription_text.id
}