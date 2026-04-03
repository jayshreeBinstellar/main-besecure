import { Controller, Post, Body, Get, Param, Patch, Delete, UseGuards, Query, Header, StreamableFile } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { TenantsService } from './tenants.service';
import { InternalApiKeyGuard } from '../../core/guards/internal-api-key.guard';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('tenants')
export class TenantsController {
  constructor(private tenantsService: TenantsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Body() body: any) {
    return this.tenantsService.createTenant(body);
  }

  @Post('register')
  async register(@Body() body: any) {
    // Public enrollment (e.g. landing page): creates tenant and optional initial admin user.
    return this.tenantsService.createTenant(body);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    return this.tenantsService.updateTenant(id, body);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.tenantsService.deleteTenant(id);
  }

  // Public: safe metadata only (no DB connection info)
  @Get('status/:subdomain')
  async getStatus(@Param('subdomain') subdomain: string) {
    return this.tenantsService.findBySubdomain(subdomain);
  }

  // Internal: tenant backend uses this to resolve DB connection info.
  @UseGuards(InternalApiKeyGuard)
  @Get('resolve/:subdomain')
  async resolve(@Param('subdomain') subdomain: string) {
    return this.tenantsService.resolveTenantDb(subdomain);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  @ApiOperation({ summary: 'Find all tenants with pagination, search, and filters' })
  @ApiBearerAuth()
  async findAll(@Query() query: any) {
    return this.tenantsService.findAll(query);
  }

  @UseGuards(JwtAuthGuard)
  @Get('export/excel')
  @ApiOperation({ summary: 'Export tenants as Excel' })
  @Header('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
  @Header('Content-Disposition', 'attachment; filename="tenants.xlsx"')
  async exportExcel(@Query() query: any) {
    const buffer = await this.tenantsService.exportExcel(query);
    return new StreamableFile(buffer);
  }

  @UseGuards(JwtAuthGuard)
  @Get('export/pdf')
  @ApiOperation({ summary: 'Export tenants as PDF' })
  @Header('Content-Type', 'application/pdf')
  @Header('Content-Disposition', 'attachment; filename="tenants.pdf"')
  async exportPdf(@Query() query: any) {
    const buffer = await this.tenantsService.exportPdf(query);
    return new StreamableFile(buffer);
  }
}
