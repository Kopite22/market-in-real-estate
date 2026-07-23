export interface ApiResponse<T> {
  success: boolean;
  message: string;
  count: number;
  searchParams: any;
  param: T;
}

export interface ApiError {
  message: string;
  status: number;
}
