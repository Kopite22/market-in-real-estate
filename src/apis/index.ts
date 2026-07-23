import type { ApiResponse, ApiError } from '@/types/api';

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080';

const request = async <T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> => {
  const url = `${API_BASE_URL}${endpoint}`;

  const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    accept: 'application/json',
    ...options?.headers,
  };

  if (token) {
    if (headers instanceof Headers) {
      headers.set('Authorization', `Bearer ${token}`);
    } else {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
    }
  }

  const config: RequestInit = {
    headers,
    ...options,
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw {
        message: data.message || 'API 요청 실패',
        status: response.status,
      } as ApiError;
    }

    return {
      ...data,
      status: response.status,
    };
  } catch (error) {
    if (error && typeof error === 'object' && 'status' in error) {
      throw error;
    }
    throw {
      message: '네트워크 오류가 발생했습니다.',
      status: 0,
    } as ApiError;
  }
};

export const apiClient = {
  get: <T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> =>
    request<T>(endpoint, { ...options, method: 'GET' }),

  post: <T>(
    endpoint: string,
    body?: unknown,
    options?: RequestInit
  ): Promise<ApiResponse<T>> =>
    request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    }),

  put: <T>(
    endpoint: string,
    body?: unknown,
    options?: RequestInit
  ): Promise<ApiResponse<T>> =>
    request<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    }),

  delete: <T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<ApiResponse<T>> =>
    request<T>(endpoint, { ...options, method: 'DELETE' }),
};

// [사용예시]
/*

import { useQuery } from '@tanstack/react-query';
import { apiUser } from '@/apis/user';

const {
  data: userInfo,
  isLoading,
  error,
  refetch,
} = useQuery({
  queryKey: ['apiUser'],
  queryFn: apiUser.getUserData
   // enabled: true   // 처음에 페이지 진입시 호출 안함
});


<div className="p-4">
    {isLoading && <p>로딩 중...</p>}
    {error && (
      <p className="text-red-500">
        오류: {error instanceof Error ? error.message : '알 수 없는 오류'}
      </p>
    )}
    {userInfo && (
      <div className="space-y-2">
        <p>ID: {userInfo.id}</p>
        <p>이름: {userInfo.name}</p>
        <p>이메일: {userInfo.email}</p>
      </div>
    )}
    <button onClick={() => refetch()}>
      수동으로 다시 불러오기
    </button>
  </div>

*/
