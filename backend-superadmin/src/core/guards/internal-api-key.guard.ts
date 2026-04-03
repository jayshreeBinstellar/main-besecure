import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class InternalApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();

    // If not configured, do not block local/dev usage.
    const expected = process.env.INTERNAL_API_KEY;
    if (!expected) return true;

    const provided = (req.headers['x-internal-api-key'] as string) || '';
    return provided === expected;
  }
}
