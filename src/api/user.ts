import apiClient from '../utils/apiClient';
import { User } from '../types/User';

interface Authenticate {
  ok: true;
  token: string;
  userId: string;
}

export const authenticate = (email: string, password: string) => {
  return apiClient(false).post<Authenticate>('/user/auth', {
    email, password,
  });
};

interface ForgotPassword {
  ok: true;
}

export const forgotPassword = (email: string) => {
  return apiClient(false).post<ForgotPassword>('/user/forgotPassword', {
    email,
  });
};

interface CreateAccount {
  ok: true;
  token: string;
  userId: string;
}

export const createAccount = (email: string, firstName: string, lastName: string, password: string) => {
  return apiClient(false).put<CreateAccount>('/user', {
    email, firstName, lastName, password,
  });
};

interface GetUserData {
  ok: true;
  user: User;
}

export const getUserData = (userId: string) => {
  return apiClient(true).get<GetUserData>(`/user/${userId}`);
};

interface VerifyAccount {
  ok: true;
}

export const verifyAccount = (userId: string, code: string) => {
  return apiClient(false).post<VerifyAccount>(`/user/${userId}/verify`, {
    code,
  });
};

interface ResetPassword {
  ok: true;
}

export const resetPassword = (userId: string, code: string, password: string) => {
  return apiClient(false).post<ResetPassword>(`/user/${userId}/password/reset`, {
    code, password,
  });
};
