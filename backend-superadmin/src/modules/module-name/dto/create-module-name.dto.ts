import { IsString, IsNotEmpty, IsEnum, MaxLength, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ModuleNameStatus } from '../../../database/enums';

export class CreateModuleNameDto {
  @ApiProperty({ example: 'Dashboard', description: 'Name of the module' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  name: string;

  @ApiPropertyOptional({ enum: ModuleNameStatus, default: ModuleNameStatus.ACTIVE })
  @IsEnum(ModuleNameStatus)
  @IsOptional()
  status?: ModuleNameStatus;
}
