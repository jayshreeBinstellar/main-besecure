import { Injectable, NestMiddleware } from '@nestjs/common';
import { UserContextService } from '../context/user-context.service';
import { Request, Response, NextFunction } from 'express';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class ContextMiddleware implements NestMiddleware {
  constructor(private readonly userContext: UserContextService) {}

  use(req: Request, res: Response, next: NextFunction) {
    this.userContext.runWithContext(() => {
        // Look for token in headers
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.split(' ')[1];
            try {
                // We decode only to get the ID for context; validation is handled by JwtAuthGuard later
                const decoded: any = jwt.decode(token);
                if (decoded && decoded.sub) {
                    this.userContext.setUserId(decoded.sub);
                }
            } catch (e) {
                // Ignore decoding errors her as it's just for context seeding
            }
        }
        next();
    });
  }
}
