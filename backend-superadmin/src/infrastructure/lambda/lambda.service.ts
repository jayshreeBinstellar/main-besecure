import { Injectable, Logger } from '@nestjs/common';
import { ConfigService }      from '@nestjs/config';
import {
  LambdaClient,
  InvokeCommand,
  InvokeCommandInput,
} from '@aws-sdk/client-lambda';
import { LambdaResponse } from '../../core/types';

@Injectable()
export class LambdaService {
  private readonly client: LambdaClient;
  private readonly logger = new Logger(LambdaService.name);

  constructor(private readonly config: ConfigService) {
    this.client = new LambdaClient({
      region: config.get<string>('aws.region', 'ap-south-1'),
    });
  }

  async invoke<TInput = unknown, TOutput = unknown>(
    functionName: string,
    payload: TInput,
    invocationType: 'RequestResponse' | 'Event' = 'RequestResponse',
  ): Promise<LambdaResponse<TOutput>> {
    const input: InvokeCommandInput = {
      FunctionName:   functionName,
      InvocationType: invocationType,
      Payload:        Buffer.from(JSON.stringify(payload)),
    };

    try {
      this.logger.log(`Invoking Lambda: ${functionName}`);
      const command  = new InvokeCommand(input);
      const response = await this.client.send(command);

      if (response.FunctionError) {
        throw new Error(`Lambda error [${functionName}]: ${response.FunctionError}`);
      }

      const rawBody = response.Payload
        ? JSON.parse(Buffer.from(response.Payload).toString())
        : null;

      return {
        statusCode: response.StatusCode ?? 200,
        body:       rawBody as TOutput,
      };
    } catch (err) {
      this.logger.error(`Lambda invocation failed: ${functionName}`, err);
      throw err;
    }
  }

  /** Fire-and-forget async invocation — does not wait for response */
  async invokeAsync<TInput = unknown>(
    functionName: string,
    payload: TInput,
  ): Promise<void> {
    await this.invoke(functionName, payload, 'Event');
  }
}
