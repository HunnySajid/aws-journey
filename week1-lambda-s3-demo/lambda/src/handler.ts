import { S3 } from "@aws-sdk/client-s3";
import { randomUUID } from "crypto";

const s3 = new S3({});
const BUCKET = process.env.BUCKET_NAME!;

/**
 * Expects: event.body = { "content": "Hello world" }
 */
export const handler = async (event: any) => {
  try {
    const payload = event.body
    ? JSON.parse(event.body)   // when invoked through API Gateway
    : event;                   // when invoked directly from CLI
  const content = payload.content ?? "empty";
    const key = `${randomUUID()}.txt`;

    await s3.putObject({
      Bucket: BUCKET,
      Key: key,
      Body: content,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Uploaded successfully",
        key,
      }),
    };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: "Error" };
  }
};
