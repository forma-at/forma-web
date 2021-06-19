import { authenticatedClient as client } from '../utils/apiClient';
import { Teacher, Subject, Language } from '../types/Teacher';
import { MembershipWithSchoolData } from '../types/Membership';

interface OkResponse {
  ok: true;
}

interface OkResponseWithTeacher extends OkResponse {
  teacher: Teacher;
}

interface OkResponseWithMembership extends OkResponse {
  schools: MembershipWithSchoolData[];
}

interface OkResponseWithSkills extends OkResponse {
  subjects: Subject[],
  languages: Language[],
}

export const createTeacher = (subjects: Subject[], languages: Language[]) => {
  return client.put<OkResponseWithTeacher>('/teacher', {
    subjects,
    languages,
  });
};

export const getTeacher = (teacherId: string) => {
  return client.get<OkResponseWithTeacher>(`/teacher/${teacherId}`);
};

export const updateTeacher = (teacherId: string, update: { subjects?: Subject[], languages?: Language[] }) => {
  return client.post<OkResponseWithTeacher>(`/teacher/${teacherId}`, { ...update });
};

export const getTeacherSchools = (teacherId: string) => {
  return client.get<OkResponseWithMembership>(`/teacher/${teacherId}/schools`);
};

export const getAllSkills = () => {
  return client.get<OkResponseWithSkills>('/teacher/skills');
};
