import { Injectable, Logger } from '@nestjs/common';
import { ConfigService }      from '@nestjs/config';
import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { Readable }     from 'stream';

@Injectable()
export class S3Service {
  private readonly client: S3Client;
  private readonly bucket: string;
  private readonly logger = new Logger(S3Service.name);

  constructor(private readonly config: ConfigService) {
    this.client = new S3Client({
      region: config.get<string>('aws.region', 'ap-south-1'),
    });
    this.bucket = config.get<string>('aws.s3Bucket', 'besecure-storage');
  }

  async upload(
    key: string,
    body: Buffer | Readable | string,
    contentType = 'application/octet-stream',
  ): Promise<string> {
    await this.client.send(new PutObjectCommand({
      Bucket:      this.bucket,
      Key:         key,
      Body:        body,
      ContentType: contentType,
    }));
    this.logger.log(`Uploaded to S3: ${key}`);
    return key;
  }

  async getPresignedUrl(key: string, expiresInSeconds = 3600): Promise<string> {
    const command = new GetObjectCommand({ Bucket: this.bucket, Key: key });
    return getSignedUrl(this.client, command, { expiresIn: expiresInSeconds });
  }

  async delete(key: string): Promise<void> {
    await this.client.send(new DeleteObjectCommand({ Bucket: this.bucket, Key: key }));
    this.logger.log(`Deleted from S3: ${key}`);
  }

  buildKey(prefix: string, filename: string): string {
    return `${prefix}/${filename}`;
  }

  buildInvoiceKey(tenantId: string, invoiceId: string): string {
    return `invoices/${tenantId}/${invoiceId}.pdf`;
  }

  buildExportKey(tenantId: string, filename: string): string {
    return `exports/${tenantId}/${Date.now()}-${filename}`;
  }
}
