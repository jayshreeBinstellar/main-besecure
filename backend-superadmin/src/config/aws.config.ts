import { registerAs } from '@nestjs/config';

export default registerAs('aws', () => ({
  region:          process.env.AWS_REGION ?? 'ap-south-1',
  s3Bucket:        process.env.AWS_S3_BUCKET ?? 'besecure-storage',
  sesFromEmail:    process.env.AWS_SES_FROM_EMAIL ?? 'noreply@besecure.com',
  sesFromName:     process.env.AWS_SES_FROM_NAME ?? 'BeSecure Platform',
}));
