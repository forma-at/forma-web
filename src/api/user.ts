import apiClient from '../utils/apiClient';
import { User } from '../types/User';

interface OkResponse {
  ok: true;
}

interface AuthenticationResponse extends OkResponse {
  token: string;
  userId: string;
}

interface UserResponse extends OkResponse {
  user: User;
}

export const authenticate = (email: string, password: string) => {
  return apiClient(false).post<AuthenticationResponse>('/user/auth', {
    email, password,
  });
};

export const forgotPassword = (email: string) => {
  return apiClient(false).post<OkResponse>('/user/forgotPassword', {
    email,
  });
};

export const createAccount = (email: string, firstName: string, lastName: string, password: string) => {
  return apiClient(false).put<AuthenticationResponse>('/user', {
    email, firstName, lastName, password,
  });
};

export const getUserData = (userId: string) => {
  return apiClient(true).get<UserResponse>(`/user/${userId}`);
};

export const verifyAccount = (userId: string, code: string) => {
  return apiClient(false).post<OkResponse>(`/user/${userId}/verify`, {
    code,
  });
};

export const resetPassword = (userId: string, code: string, password: string) => {
  return apiClient(false).post<OkResponse>(`/user/${userId}/password/reset`, {
    code, password,
  });
};
