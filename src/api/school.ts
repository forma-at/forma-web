import { authenticatedClient as client } from '../utils/apiClient';
import { School, Address } from '../types/School';
import { MembershipWithTeacherData } from '../types/Membership';

interface OkResponse {
  ok: true;
}

interface OkResponseWithSchool extends OkResponse {
  school: School;
}

interface OkResponseWithMembership extends OkResponse {
  teachers: MembershipWithTeacherData[];
}

interface OkResponseWithSchoolList extends OkResponse {
  schools: {
    id: string;
    name: string;
    address: Address;
    description?: string;
  }[];
}

export const createSchool = (name: string, address: Address, description?: string) => {
  return client.put<OkResponseWithSchool>('/school', {
    name,
    ...address,
    description,
  });
};

export const getSchool = (schoolId: string) => {
  return client.get<OkResponseWithSchool>(`/school/${schoolId}`);
};

export const updateSchool = (schoolId: string, update: { name?: string; description?: string } & Address) => {
  return client.post<OkResponseWithSchool>(`/school/${schoolId}`, { ...update });
};

export const getSchoolTeachers = (schoolId: string) => {
  return client.get<OkResponseWithMembership>(`/school/${schoolId}/teachers`);
};

export const getAllSchools = () => {
  return client.get<OkResponseWithSchoolList>('/school/public');
};
