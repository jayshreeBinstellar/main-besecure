export interface LambdaResponse<T = unknown> {
  statusCode: number;
  body: T;
}
