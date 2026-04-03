import { IsString, IsNotEmpty, IsOptional, IsEnum, IsUUID, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PermissionType, PermissionLevel, PermissionStatus } from '../../../database/enums';

export class CreateRolePermissionDto {
  @ApiProperty({ example: 'uuid', description: 'ID of the role' })
  @IsUUID()
  @IsNotEmpty()
  roleId: string;

  @ApiProperty({ example: 'uuid', description: 'ID of the module' })
  @IsUUID()
  @IsNotEmpty()
  moduleId: string;

  @ApiPropertyOptional({ enum: PermissionType, default: PermissionType.USER })
  @IsEnum(PermissionType)
  @IsOptional()
  permissionType?: PermissionType;

  @ApiProperty({ enum: PermissionLevel, example: PermissionLevel.READ })
  @IsEnum(PermissionLevel)
  @IsNotEmpty()
  permissionLevel: PermissionLevel;

  @ApiPropertyOptional({ enum: PermissionStatus, default: PermissionStatus.ACTIVE })
  @IsEnum(PermissionStatus)
  @IsOptional()
  status?: PermissionStatus;
}
