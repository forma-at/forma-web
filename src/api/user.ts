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
  return apiClient(false).post<OkResponse>('/user/password/forgot', {
    email,
  });
};

export const resetPassword = (userId: string, code: string, password: string) => {
  return apiClient(false).post<OkResponse>('/user/password/reset', {
    userId, code, password,
  });
};

export const createUser = (
  type: string, email: string, firstName: string, lastName: string, password: string, language: string,
) => {
  return apiClient(false).put<AuthenticationResponse>('/user', {
    type, email, firstName, lastName, password, language,
  });
};

export const getUser = (userId: string) => {
  return apiClient(true).get<UserResponse>(`/user/${userId}`);
};

export const deleteUser = (userId: string, currentPassword: string) => {
  return apiClient(true).delete<OkResponse>(`/user/${userId}`, {
    currentPassword,
  });
};

export const verifyUser = (userId: string, code: string) => {
  return apiClient(true).post<OkResponse>(`/user/${userId}/verify`, {
    code,
  });
};
