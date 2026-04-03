import { SelectQueryBuilder, ObjectLiteral } from 'typeorm';

export interface PaginatedResult<T> {
  items: T[];
  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
}

export interface QueryOptions {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
  filter?: Record<string, any>;
}

export async function applyQueryHelpers<T extends ObjectLiteral>(
  queryBuilder: SelectQueryBuilder<T>,
  options: QueryOptions,
  searchFields: string[] = [],
): Promise<PaginatedResult<T>> {
  const page = Math.max(1, options.page || 1);
  const limit = Math.min(100, Math.max(1, options.limit || 10));
  const skip = (page - 1) * limit;

  // Search
  if (options.search && searchFields.length > 0) {
    options.search.split(' ').forEach((term, index) => {
      const subQuery = searchFields
        .map((field) => `${field} ILIKE :term${index}`)
        .join(' OR ');
      queryBuilder.andWhere(`(${subQuery})`, { [`term${index}`]: `%${term}%` });
    });
  }

  // Filters
  if (options.filter) {
    Object.entries(options.filter).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        if (Array.isArray(value)) {
          queryBuilder.andWhere(`${queryBuilder.alias}.${key} IN (:...${key})`, { [key]: value });
        } else {
          queryBuilder.andWhere(`${queryBuilder.alias}.${key} = :${key}`, { [key]: value });
        }
      }
    });
  }

  // Sorting
  const sortBy = options.sortBy || 'createdAt';
  const sortOrder = options.sortOrder || 'DESC';
  queryBuilder.orderBy(`${queryBuilder.alias}.${sortBy}`, sortOrder);

  // Pagination
  const [items, totalItems] = await queryBuilder
    .skip(skip)
    .take(limit)
    .getManyAndCount();

  const totalPages = Math.ceil(totalItems / limit);

  return {
    items,
    meta: {
      totalItems,
      itemCount: items.length,
      itemsPerPage: limit,
      totalPages,
      currentPage: page,
    },
  };
}
