import { Injectable, Logger } from '@nestjs/common';
import { ConfigService }      from '@nestjs/config';
import {
  SESClient,
  SendEmailCommand,
  SendEmailCommandInput,
} from '@aws-sdk/client-ses';

export interface MailOptions {
  to:       string | string[];
  subject:  string;
  html:     string;
  text?:    string;
  cc?:      string[];
  bcc?:     string[];
}

@Injectable()
export class SesService {
  private readonly client: SESClient;
  private readonly fromAddress: string;
  private readonly logger = new Logger(SesService.name);

  constructor(private readonly config: ConfigService) {
    this.client = new SESClient({
      region: config.get<string>('aws.region', 'ap-south-1'),
    });
    const fromName  = config.get<string>('aws.sesFromName', 'BeSecure Platform');
    const fromEmail = config.get<string>('aws.sesFromEmail', 'noreply@besecure.com');
    this.fromAddress = `${fromName} <${fromEmail}>`;
  }

  async sendEmail(options: MailOptions): Promise<void> {
    const toAddresses = Array.isArray(options.to) ? options.to : [options.to];

    const input: SendEmailCommandInput = {
      Source: this.fromAddress,
      Destination: {
        ToAddresses:  toAddresses,
        CcAddresses:  options.cc,
        BccAddresses: options.bcc,
      },
      Message: {
        Subject: { Data: options.subject, Charset: 'UTF-8' },
        Body: {
          Html: { Data: options.html, Charset: 'UTF-8' },
          ...(options.text
            ? { Text: { Data: options.text, Charset: 'UTF-8' } }
            : {}),
        },
      },
    };

    try {
      await this.client.send(new SendEmailCommand(input));
      this.logger.log(`Email sent to: ${toAddresses.join(', ')}`);
    } catch (err) {
      this.logger.error('SES email failed', err);
      throw err;
    }
  }
}
