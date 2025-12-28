export interface PagingResult<T> {
  data: T[];
  meta: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
  };
}

type ModelDelegate = {
  findMany: (args: any) => Promise<any>;
  count: (args: any) => Promise<number>;
};

type FindManyArgs<T extends ModelDelegate> = Parameters<T['findMany']>[0];

export async function paginate<T extends ModelDelegate>(
  model: T,
  page: number = 1,
  limit: number = 10,
  options?: FindManyArgs<T>,
): Promise<PagingResult<Awaited<ReturnType<T['findMany']>>>> {
  const skip = (page - 1) * limit;
  const take = Number(limit);

  const where: unknown = options?.where || {};

  const [totalItems, data] = (await Promise.all([
    model.count({ where }),
    model.findMany({ ...options, skip, take }),
  ])) as [number, Awaited<ReturnType<T['findMany']>>];

  const totalPages = Math.ceil(totalItems / limit);

  return {
    data,
    meta: {
      totalItems,
      totalPages,
      currentPage: Number(page),
      pageSize: Number(limit),
    },
  };
}
