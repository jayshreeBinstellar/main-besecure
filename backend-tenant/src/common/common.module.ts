import { Global, Module } from '@nestjs/common';
import { UserContextService } from './context/user-context.service';

@Global()
@Module({
  providers: [UserContextService],
  exports: [UserContextService],
})
export class CommonModule {}
