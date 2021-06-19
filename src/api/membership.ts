import { authenticatedClient as client } from '../utils/apiClient';
import { Membership } from '../types/Membership';

interface OkResponse {
  ok: true;
}

interface OkResponseWithMembership extends OkResponse {
  membership: Membership;
}

export const createMembership = (schoolId: string) => {
  return client.put<OkResponseWithMembership>(`/school/${schoolId}`);
};

export const getMembership = (schoolId: string, teacherId: string) => {
  return client.get<OkResponseWithMembership>(`/school/${schoolId}/${teacherId}`);
};

export const updateMembership = (schoolId: string, teacherId: string, status: string) => {
  return client.post<OkResponseWithMembership>(`/school/${schoolId}/${teacherId}`, {
    status,
  });
};

export const deleteMembership = (schoolId: string, teacherId: string) => {
  return client.delete<OkResponse>(`/school/${schoolId}/${teacherId}`);
};
