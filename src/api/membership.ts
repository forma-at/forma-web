import { authenticatedClient as client } from '../utils/apiClient';
import { Membership, MembershipWithTeacherData, MembershipWithSchoolData } from '../types/Membership';

interface OkResponse {
  ok: true;
}

interface OkResponseWithMembership extends OkResponse {
  membership: Membership;
}

interface OkResponseWithMembershipWithTeacherData extends OkResponse {
  membership: MembershipWithTeacherData;
}

interface OkResponseWithMembershipWithSchoolData extends OkResponse {
  membership: MembershipWithSchoolData;
}

export const createMembership = (schoolId: string) => {
  return client.put<OkResponseWithMembershipWithSchoolData>(`/school/${schoolId}/membership`);
};

export const getMembership = (schoolId: string, teacherId: string) => {
  return client.get<OkResponseWithMembership>(`/school/${schoolId}/membership/${teacherId}`);
};

export const updateMembership = (schoolId: string, teacherId: string, status: string) => {
  return client.post<OkResponseWithMembershipWithTeacherData>(`/school/${schoolId}/membership/${teacherId}`, {
    status,
  });
};

export const deleteMembership = (schoolId: string, teacherId: string) => {
  return client.delete<OkResponse>(`/school/${schoolId}/membership/${teacherId}`);
};
