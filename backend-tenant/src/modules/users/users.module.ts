import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { TenantPrismaModule } from '../../core/prisma/prisma.module';
import { UsersController } from './users.controller';
import { CommonModule } from '../../common/common.module';

@Module({
    imports: [TenantPrismaModule, CommonModule],
    providers: [UsersService],
    controllers: [UsersController],
    exports: [UsersService],
})
export class UsersModule { }
