# Goal

✅ Deploy a Lambda that uploads files to S3

✅ Invoke it through AWS Console or aws lambda invoke

✅ See logs in CloudWatch

✅ Destroy/recreate cleanly via Terraform

# Concept

| Concept               | Why it’s needed                                          | What you control                                            |
| --------------------- | -------------------------------------------------------- | ----------------------------------------------------------- |
| **Folder structure**  | Keeps code + infra organized                             | Name files however you like; just match Terraform `handler` |
| **Handler naming**    | AWS entry point into your Lambda                         | Terraform’s `handler` must match your export name           |
| **Terraform destroy** | Cleanly remove infra to save cost + test reproducibility | Use in dev/staging freely, avoid in prod                    |
| **Zipping Lambda**    | AWS requires code bundle                                 | You zip manually (or via CI) before deploy                  |


# Terraform
Log after running `terraform apply`

Terraform used the selected providers to generate the following execution plan. Resource actions are indicated with the following symbols:
  + create

Terraform will perform the following actions:

  # aws_iam_role.lambda_exec will be created
  + resource "aws_iam_role" "lambda_exec" {
      + arn                   = (known after apply)
      + assume_role_policy    = jsonencode(
            {
              + Statement = [
                  + {
                      + Action    = "sts:AssumeRole"
                      + Effect    = "Allow"
                      + Principal = {
                          + Service = "lambda.amazonaws.com"
                        }
                    },
                ]
              + Version   = "2012-10-17"
            }
        )
      + create_date           = (known after apply)
      + force_detach_policies = false
      + id                    = (known after apply)
      + managed_policy_arns   = (known after apply)
      + max_session_duration  = 3600
      + name                  = "lambda-s3-demo-lambda-role"
      + name_prefix           = (known after apply)
      + path                  = "/"
      + tags_all              = (known after apply)
      + unique_id             = (known after apply)

      + inline_policy (known after apply)
    }

  # aws_iam_role_policy.lambda_policy will be created
  + resource "aws_iam_role_policy" "lambda_policy" {
      + id          = (known after apply)
      + name        = "lambda-s3-demo-lambda-policy"
      + name_prefix = (known after apply)
      + policy      = (known after apply)
      + role        = (known after apply)
    }

  # aws_lambda_function.uploader will be created
  + resource "aws_lambda_function" "uploader" {
      + architectures                  = (known after apply)
      + arn                            = (known after apply)
      + code_sha256                    = (known after apply)
      + filename                       = "./../dist/uploader.zip"
      + function_name                  = "lambda-s3-demo-uploader"
      + handler                        = "index.handler"
      + id                             = (known after apply)
      + invoke_arn                     = (known after apply)
      + last_modified                  = (known after apply)
      + memory_size                    = 128
      + package_type                   = "Zip"
      + publish                        = false
      + qualified_arn                  = (known after apply)
      + qualified_invoke_arn           = (known after apply)
      + reserved_concurrent_executions = -1
      + role                           = (known after apply)
      + runtime                        = "nodejs20.x"
      + signing_job_arn                = (known after apply)
      + signing_profile_version_arn    = (known after apply)
      + skip_destroy                   = false
      + source_code_hash               = (known after apply)
      + source_code_size               = (known after apply)
      + tags_all                       = (known after apply)
      + timeout                        = 10
      + version                        = (known after apply)

      + environment {
          + variables = {
              + "BUCKET_NAME" = "lambda-s3-demo-uploads"
            }
        }

      + ephemeral_storage (known after apply)

      + logging_config (known after apply)

      + tracing_config (known after apply)
    }

  # aws_s3_bucket.uploads will be created
  + resource "aws_s3_bucket" "uploads" {
      + acceleration_status         = (known after apply)
      + acl                         = (known after apply)
      + arn                         = (known after apply)
      + bucket                      = "lambda-s3-demo-uploads"
      + bucket_domain_name          = (known after apply)
      + bucket_prefix               = (known after apply)
      + bucket_regional_domain_name = (known after apply)
      + force_destroy               = false
      + hosted_zone_id              = (known after apply)
      + id                          = (known after apply)
      + object_lock_enabled         = (known after apply)
      + policy                      = (known after apply)
      + region                      = (known after apply)
      + request_payer               = (known after apply)
      + tags_all                    = (known after apply)
      + website_domain              = (known after apply)
      + website_endpoint            = (known after apply)

      + cors_rule (known after apply)

      + grant (known after apply)

      + lifecycle_rule (known after apply)

      + logging (known after apply)

      + object_lock_configuration (known after apply)

      + replication_configuration (known after apply)

      + server_side_encryption_configuration (known after apply)

      + versioning (known after apply)

      + website (known after apply)
    }

  # aws_s3_bucket_public_access_block.uploads will be created
  + resource "aws_s3_bucket_public_access_block" "uploads" {
      + block_public_acls       = true
      + block_public_policy     = true
      + bucket                  = (known after apply)
      + id                      = (known after apply)
      + ignore_public_acls      = true
      + restrict_public_buckets = true
    }

Plan: 5 to add, 0 to change, 0 to destroy.

Changes to Outputs:
  + bucket_name = "lambda-s3-demo-uploads"
  + lambda_name = "lambda-s3-demo-uploader"

Do you want to perform these actions?
  Terraform will perform the actions described above.
  Only 'yes' will be accepted to approve.

  Enter a value: yes

aws_iam_role.lambda_exec: Creating...
aws_s3_bucket.uploads: Creating...
aws_iam_role.lambda_exec: Creation complete after 2s [id=lambda-s3-demo-lambda-role]
aws_s3_bucket.uploads: Creation complete after 4s [id=lambda-s3-demo-uploads]
aws_s3_bucket_public_access_block.uploads: Creating...
aws_iam_role_policy.lambda_policy: Creating...
aws_lambda_function.uploader: Creating...
aws_s3_bucket_public_access_block.uploads: Creation complete after 0s [id=lambda-s3-demo-uploads]
aws_iam_role_policy.lambda_policy: Creation complete after 1s [id=lambda-s3-demo-lambda-role:lambda-s3-demo-lambda-policy]
aws_lambda_function.uploader: Still creating... [00m10s elapsed]
aws_lambda_function.uploader: Creation complete after 15s [id=lambda-s3-demo-uploader]

Apply complete! Resources: 5 added, 0 changed, 0 destroyed.

Outputs:

bucket_name = "lambda-s3-demo-uploads"
lambda_name = "lambda-s3-demo-uploader"




## How to run?


Inside `lambda`
run `npm install`

npx ts-node scripts/build.ts

Inside `infra`

```
terraform init
terraform plan
terraform apply
```

Expected output after `apply` completes

```
Outputs:
bucket_name = "lambda-s3-demo-uploads"
lambda_name = "lambda-s3-demo-uploader"
```


Invoke the Lambda:

```
aws lambda invoke \
  --function-name lambda-s3-demo-uploader \
  --payload '{"body": "{\"content\":\"Hello world from Lambda\"}"}' \
  output.json
```


Check CloudWatch Logs to see execution.

Cleanup

`terraform destroy`

Learning
- How Lambda permissions tie to resources (IAM + role)
- Terraform deployment loop (init → plan → apply → destroy)
- Packaging Lambda properly (build → zip → reference)
- Using env vars in Lambda
