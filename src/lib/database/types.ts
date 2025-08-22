export interface Collection<T> {
  name: string;
  data: T[];
}

export interface QueryOptions {
  limit?: number;
  offset?: number;
  orderBy?: {
    field: string;
    direction: 'asc' | 'desc';
  };
}

export interface DatabaseError extends Error {
  code: string;
  details?: any;
}