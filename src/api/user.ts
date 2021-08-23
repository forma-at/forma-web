import apiClient from '../utils/apiClient';
import { User } from '../types/User';
import { School } from '../types/School';
import { Teacher } from '../types/Teacher';

interface OkResponse {
  ok: true;
}

interface OkResponseWithToken extends OkResponse {
  token: string;
  userId: string;
}

interface OkResponseWithUser extends OkResponse {
  user: User;
}

interface OkResponseWithUserAndSelfData extends OkResponse {
  user: User;
  school?: School;
  teacher?: Teacher;
}

export const authenticate = (email: string, password: string) => {
  return apiClient(false).post<OkResponseWithToken>('/user/auth', {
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

export const getSelfData = () => {
  return apiClient(true).get<OkResponseWithUserAndSelfData>('/user/self');
};

export const getUser = (userId: string) => {
  return apiClient(true).get<OkResponseWithUser>(`/user/${userId}`);
};

export const createUser = (
  type: string, firstName: string, lastName: string, email: string, phone: string, password: string, language: string,
) => {
  return apiClient(false).put<OkResponseWithToken>('/user', {
    type, firstName, lastName, email, phone, password, language,
  });
};

export const deleteUser = (userId: string, currentPassword: string) => {
  return apiClient(true).delete<OkResponse>(`/user/${userId}`, {
    currentPassword,
  });
};

export const verifyUser = (userId: string, code: string) => {
  return apiClient(true).post<OkResponseWithUser>(`/user/${userId}/verify`, {
    code,
  });
};

export const updateUserProfile = (userId: string, currentPassword: string, update: {
  firstName?: string, lastName?: string, email?: string, phone?: string, password?: string
}) => {
  return apiClient(true).post<OkResponseWithUser>(`/user/${userId}/profile`, {
    currentPassword,
    ...update,
  });
};

export const updateUserLanguage = (userId: string, language: string) => {
  return apiClient(true).post<OkResponseWithUser>(`/user/${userId}/language`, {
    language,
  });
};
