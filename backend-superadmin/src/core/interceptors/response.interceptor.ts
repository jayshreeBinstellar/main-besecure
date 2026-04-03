import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  StreamableFile,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { createResponse } from '../helpers/api-response.helper';

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, any> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const statusCode = context.switchToHttp().getResponse().statusCode;
    
    return next.handle().pipe(
      map((data) => {
        // Skip transformation for file streams
        if (data instanceof StreamableFile) {
          return data;
        }

        // If data already has the structure (e.g. manually skipped), return as is
        if (data && data.meta && data.statusCode) {
          return data;
        }

        const message = data?.message || 'Request successful';
        // Remove message from data if it exists to avoid redundancy
        if (data?.message) {
            delete data.message;
        }

        return createResponse(data, message, 1, statusCode);
      }),
    );
  }
}
