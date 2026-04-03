import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TenantPrismaModule } from './core/prisma/prisma.module';
import { UsersModule } from './modules/users/users.module';

import { ConfigModule } from '@nestjs/config';

import { AuthModule } from './modules/auth/auth.module';

import { MetadataModule } from './modules/metadata/metadata.module';
import { CommonModule } from './common/common.module';
import { ContextMiddleware } from './common/middleware/context.middleware';

@Module({
  imports: [
    CommonModule,
    ConfigModule.forRoot({ isGlobal: true }),
    TenantPrismaModule,
    UsersModule,
    AuthModule,
    MetadataModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(ContextMiddleware)
      .forRoutes('*');
  }
}
