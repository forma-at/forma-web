import axios, { AxiosResponse, AxiosRequestConfig } from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

export const tokenLocalStorageItem = 'FormaBearerToken';

type Response<T> = Promise<AxiosResponse<T>>;

const getAuthorizationToken = (): string | null => {
  try {
    return localStorage.getItem(tokenLocalStorageItem);
  } catch (err) {
    console.error(err);
    return null;
  }
};

const getRequestConfig = (authorization = true): AxiosRequestConfig => ({
  baseURL: API_URL,
  headers: {
    Authorization: authorization ? getAuthorizationToken() : undefined,
  },
});

const apiClient = (authorization: boolean) => {
  const config = getRequestConfig(authorization);
  return {
    get: <T>(url: string): Response<T> => axios.get<T>(url, config),
    delete: <T>(url: string): Response<T> => axios.delete<T>(url, config),
    put: <T>(url: string, body: Record<string, any>): Response<T> => axios.put<T>(url, body, config),
    post: <T>(url: string, body: Record<string, any>): Response<T> => axios.post<T>(url, body, config),
  };
};

export default apiClient;
