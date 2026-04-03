import { Controller, Get, Post, Body, Patch, Param, Delete, Query, HttpStatus, ParseUUIDPipe, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolePermissionService } from './role-permission.service';
import { CreateRolePermissionDto, UpdateRolePermissionDto, RolePermissionQueryDto } from './dto/index';

@ApiTags('RolePermission')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('role-permission')
export class RolePermissionController {
  constructor(private readonly rolePermissionService: RolePermissionService) {}

  @Post()
  @ApiOperation({ summary: 'Assign a new permission to a role' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'The permission has been successfully assigned.' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Role or Module not found.' })
  async create(@Body() createRolePermissionDto: CreateRolePermissionDto) {
    return await this.rolePermissionService.create(createRolePermissionDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all permissions with pagination and filtering' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Return all permissions.' })
  async findAll(@Query() query: RolePermissionQueryDto) {
    return await this.rolePermissionService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a permission by ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Return the permission.' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Permission not found.' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return await this.rolePermissionService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a permission' })
  @ApiResponse({ status: HttpStatus.OK, description: 'The permission has been successfully updated.' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Permission not found.' })
  async update(@Param('id', ParseUUIDPipe) id: string, @Body() updateRolePermissionDto: UpdateRolePermissionDto) {
    return await this.rolePermissionService.update(id, updateRolePermissionDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove a permission' })
  @ApiResponse({ status: HttpStatus.OK, description: 'The permission has been successfully removed.' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Permission not found.' })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return await this.rolePermissionService.remove(id);
  }
}
