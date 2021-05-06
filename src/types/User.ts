export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  emailConfirmed: boolean;
  createdAt: number;
  updatedAt: number;
}
