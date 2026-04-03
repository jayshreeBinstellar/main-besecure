import { Global, Module } from '@nestjs/common';
import { UserContextService } from './context/user-context.service';
import { CryptoService } from './services/crypto.service';
import { ExportService } from './services/export.service';

@Global()
@Module({
  providers: [UserContextService, CryptoService, ExportService],
  exports: [UserContextService, CryptoService, ExportService],
})
export class CommonModule {}
