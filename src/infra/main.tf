# ----------------------------
# Provider
# ----------------------------
provider "aws" {
  region = var.aws_region
}

module "ingestion" {
  source = "./modules/ingestion"
  project_name      = var.project_name
}

module "ml_processing_queues" {
  source = "./modules/ml_processing_queues"
  bucket_name = module.ingestion.transcription_bucket_name
}