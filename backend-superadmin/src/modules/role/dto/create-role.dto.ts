import { IsString, IsNotEmpty, IsOptional, IsEnum, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RoleStatus } from '../../../database/enums';

export class CreateRoleDto {
  @ApiProperty({ example: 'ADMIN', description: 'Unique name of the role' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  roleName: string;

  @ApiProperty({ example: 'Administrator with full access', description: 'Description of the role' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  description: string;

  @ApiPropertyOptional({ enum: RoleStatus, default: RoleStatus.ACTIVE })
  @IsEnum(RoleStatus)
  @IsOptional()
  status?: RoleStatus;
}
