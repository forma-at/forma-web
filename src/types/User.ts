export enum UserType {
  school = 'school',
  teacher = 'teacher',
}

export interface User {
  id: string;
  type: UserType;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  password: string;
  emailConfirmed: boolean;
  language: string;
  createdAt: number;
  updatedAt: number;
}
