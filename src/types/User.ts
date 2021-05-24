export type UserType = 'TEACHER' | 'SCHOOL';

export interface User {
  id: string;
  type: UserType;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  password: string;
  emailConfirmed: boolean;
  schoolId?: string;
  language: string;
  createdAt: number;
  updatedAt: number;
}
