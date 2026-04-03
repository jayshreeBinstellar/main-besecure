import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { createResponse } from '../utils/api-response.util';

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, any> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const statusCode = context.switchToHttp().getResponse().statusCode;
    
    return next.handle().pipe(
      map((data) => {
        if (data && data.meta && data.statusCode) {
          return data;
        }

        const message = data?.message || 'Request successful';
        if (data?.message) {
            delete data.message;
        }

        return createResponse(data, message, 1, statusCode);
      }),
    );
  }
}
