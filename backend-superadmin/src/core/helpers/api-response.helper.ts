export interface ApiResponse<T> {
  meta: {
    status: number;
    message: string;
  };
  data: T;
  statusCode: number;
}

export function createResponse<T>(
  data: T,
  message = 'Success',
  status = 1,
  statusCode = 200,
): ApiResponse<T> {
  return {
    meta: {
      status,
      message,
    },
    data,
    statusCode,
  };
}
