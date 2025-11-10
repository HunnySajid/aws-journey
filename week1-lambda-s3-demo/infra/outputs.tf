output "bucket_name" {
  value = aws_s3_bucket.uploads.bucket
}

output "lambda_name" {
  value = aws_lambda_function.uploader.function_name
}
