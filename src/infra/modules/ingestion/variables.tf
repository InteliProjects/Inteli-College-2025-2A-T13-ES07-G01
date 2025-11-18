variable "project_name" {
  description = "Prefixo do projeto."
  type = string
}

variable "lambda_runtime" {
  description = "Runtime das funções Lambda."
  type        = string
  default = "python3.13"
}

variable "lambda_build_path" {
  description = "Caminho do diretório de build para os arquivos .zip."
  type        = string
  default = "../../../services"
}