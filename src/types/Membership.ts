import { Language, Subject } from './Teacher';
import { Address } from './School';

export enum MembershipStatus {
  pending = 'pending',
  active = 'active',
  rejected = 'rejected',
}

export interface Membership {
  schoolId: string;
  teacherId: string;
  status: MembershipStatus;
  createdAt: number;
  updatedAt: number;
}

export interface MembershipWithTeacherData {
  id: string;
  status: MembershipStatus;
  subjects: Subject[];
  languages: Language[];
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
}

export interface MembershipWithSchoolData {
  id: string;
  status: MembershipStatus;
  name: string;
  address: Address;
  description?: string;
  email: string;
  phone?: string;
}
