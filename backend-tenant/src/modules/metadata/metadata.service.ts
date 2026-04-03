import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class MetadataService {
  private readonly logger = new Logger(MetadataService.name);

  async getTenantMetadata(subdomain: string) {
    const superAdminUrl = process.env.SUPERADMIN_URL;
    if (!superAdminUrl) return null;

    try {
      const response = await axios.get(`${superAdminUrl}/tenants/status/${subdomain}`);
      return response.data;
    } catch (error) {
      this.logger.error(`Failed to fetch metadata for ${subdomain}`, error as any);
      return null;
    }
  }
}
