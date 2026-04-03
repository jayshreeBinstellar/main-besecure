import { Repository, DataSource, ObjectLiteral, EntityTarget, DeepPartial } from 'typeorm';
import { UserContextService } from '../context/user-context.service';
import { Injectable } from '@nestjs/common';

@Injectable()
export abstract class BaseRepository<T extends ObjectLiteral> extends Repository<T> {
  constructor(
    target: EntityTarget<T>,
    protected readonly dataSource: DataSource,
    protected readonly userContext: UserContextService,
  ) {
    super(target, dataSource.createEntityManager());
  }

  /**
   * Creates a new entity instance and sets the audit fields (createdBy, modifiedBy).
   */
  createWithAudit(data: DeepPartial<T>): T {
    const userId = this.userContext.getUserId();
    const auditFields: any = {};
    
    if (userId) {
      if ('createdBy' in this.metadata.propertiesMap) {
        auditFields.createdBy = userId;
      }
      if ('modifiedBy' in this.metadata.propertiesMap) {
        auditFields.modifiedBy = userId;
      }
    }

    return this.create({
      ...data,
      ...auditFields,
    } as any) as any as T;
  }

  /**
   * Updates an entity and sets the modifiedBy audit field.
   */
  async updateWithAudit(id: string | number | any, data: DeepPartial<T>) {
    const userId = this.userContext.getUserId();
    const auditFields: any = {};
    
    if (userId && 'modifiedBy' in this.metadata.propertiesMap) {
      auditFields.modifiedBy = userId;
    }

    return this.update(id, {
      ...data,
      ...auditFields,
    } as any);
  }
}
