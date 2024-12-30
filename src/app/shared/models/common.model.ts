export interface IPaginator<T> {
  items: T[];
  totalRecords: number;
}

export interface IQueryParam {
  orderBy?: string;
  direction?: string;
  page?: number;
  pageSize?: number;
}