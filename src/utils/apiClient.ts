import axios, { AxiosResponse, AxiosRequestConfig } from 'axios';
import storage from './storage';

type Response<T> = Promise<AxiosResponse<T>>;

const API_URL = process.env.REACT_APP_API_URL;

const apiClient = (authorization: boolean) => {
  const config: AxiosRequestConfig = {
    baseURL: API_URL,
    headers: {
      Authorization: authorization ? storage.get(storage.BEARER_TOKEN) : undefined,
      'Content-Type': 'application/json',
    },
  };
  return {
    get: <T>(url: string): Response<T> => axios.get<T>(url, config),
    put: <T>(url: string, body: Record<string, any>): Response<T> => axios.put<T>(url, body, config),
    post: <T>(url: string, body: Record<string, any>): Response<T> => axios.post<T>(url, body, config),
    delete: <T>(url: string, body: Record<string, any>): Response<T> => axios.delete<T>(url, { ...config, data: body }),
  };
};

export default apiClient;
