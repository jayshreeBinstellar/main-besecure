import { Controller, Get, Post, Body, Patch, Param, Delete, Query, HttpStatus, ParseUUIDPipe, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ModuleNameService } from './module-name.service';
import { CreateModuleNameDto, UpdateModuleNameDto, ModuleNameQueryDto } from './dto/index';

@ApiTags('ModuleName')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('module-name')
export class ModuleNameController {
  constructor(private readonly moduleNameService: ModuleNameService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new module name' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'The module name has been successfully created.' })
  @ApiResponse({ status: HttpStatus.CONFLICT, description: 'Module name already exists.' })
  async create(@Body() createModuleNameDto: CreateModuleNameDto) {
    return await this.moduleNameService.create(createModuleNameDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all module names with pagination and filtering' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Return all module names.' })
  async findAll(@Query() query: ModuleNameQueryDto) {
    return await this.moduleNameService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a module name by ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Return the module name.' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Module name not found.' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return await this.moduleNameService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a module name' })
  @ApiResponse({ status: HttpStatus.OK, description: 'The module name has been successfully updated.' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Module name not found.' })
  async update(@Param('id', ParseUUIDPipe) id: string, @Body() updateModuleNameDto: UpdateModuleNameDto) {
    return await this.moduleNameService.update(id, updateModuleNameDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a module name' })
  @ApiResponse({ status: HttpStatus.OK, description: 'The module name has been successfully deleted.' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Module name not found.' })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return await this.moduleNameService.remove(id);
  }
}
