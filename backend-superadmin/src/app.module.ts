import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { TenantsModule } from './modules/tenants/tenants.module';
import { RoleModule } from './modules/role/role.module';
import { RolePermissionModule } from './modules/role-permission/role-permission.module';
import { ModuleNameModule } from './modules/module-name/module-name.module';


import { ConfigModule } from '@nestjs/config';
import * as Joi from 'joi';
import { /* redisConfig, */ awsConfig } from './config';

import { AuthModule } from './modules/auth/auth.module';
import { CommonModule } from './core/common.module';
import { ContextMiddleware } from './core/middleware/context.middleware';

import { /* RedisModule, */ } from './infrastructure/redis/redis.module';
import { LambdaModule } from './infrastructure/lambda/lambda.module';
import { S3Service } from './infrastructure/s3/s3.service';
import { SesService } from './infrastructure/ses/ses.service';

@Module({
  imports: [
    // ── Configuration ──────────────────────────────────────────────────────────
    CommonModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [/* redisConfig, */ awsConfig],
      validationSchema: Joi.object({
        // REDIS_HOST: Joi.string().default('localhost'),
        // REDIS_PORT: Joi.number().default(6379),
        AWS_REGION: Joi.string().default('ap-south-1'),
        AWS_S3_BUCKET: Joi.string().default('besecure-storage'),
        AWS_SES_FROM_EMAIL: Joi.string().email().default('noreply@besecure.com'),
      }),
    }),

    // ── Infrastructure ─────────────────────────────────────────────────────────
    DatabaseModule,
    // RedisModule,
    LambdaModule,

    // ── Feature Modules ────────────────────────────────────────────────────────
    TenantsModule,
    RoleModule,
    RolePermissionModule,
    ModuleNameModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService, S3Service, SesService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(ContextMiddleware)
      .forRoutes('*');
  }
}
