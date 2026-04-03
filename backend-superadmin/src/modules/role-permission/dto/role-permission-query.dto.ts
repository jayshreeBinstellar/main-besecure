import { IsOptional, IsString, IsEnum, IsInt, Min, Max, IsUUID } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { PermissionStatus, PermissionLevel } from '../../../database/enums';

export class RolePermissionQueryDto {
  @ApiPropertyOptional({ minimum: 1, default: 1 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  page?: number = 1;

  @ApiPropertyOptional({ minimum: 1, maximum: 100, default: 10 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  @IsOptional()
  limit?: number = 10;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  search?: string;

  @ApiPropertyOptional()
  @IsUUID()
  @IsOptional()
  roleId?: string;

  @ApiPropertyOptional()
  @IsUUID()
  @IsOptional()
  moduleId?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  moduleName?: string;

  @ApiPropertyOptional({ enum: PermissionLevel })
  @IsEnum(PermissionLevel)
  @IsOptional()
  permissionLevel?: PermissionLevel;

  @ApiPropertyOptional({ enum: PermissionStatus })
  @IsEnum(PermissionStatus)
  @IsOptional()
  status?: PermissionStatus;
}
