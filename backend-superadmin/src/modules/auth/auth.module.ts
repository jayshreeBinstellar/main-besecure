import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './strategies/jwt.strategy';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { User, Session, Role, RolePermission } from '../../database/entities';
import { TokenService } from './services/token.service';
import { OtpCacheService } from './services/otp-cache.service';

@Module({
    imports: [
        PassportModule,
        TypeOrmModule.forFeature([User, Session, Role, RolePermission]),
        JwtModule.registerAsync({
            imports: [ConfigModule],
            useFactory: async (configService: ConfigService) => ({
                secret: configService.get<string>('JWT_SECRET'),
                signOptions: { expiresIn: '1d' },
            }),
            inject: [ConfigService],
        }),
    ],
    providers: [AuthService, JwtStrategy, TokenService, OtpCacheService],
    controllers: [AuthController],
    exports: [AuthService, TokenService, OtpCacheService],
})
export class AuthModule { }
