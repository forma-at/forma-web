export type Subject = string;
export type Language = string;

export interface Teacher {
  id: string;
  userId: string;
  subjects: Subject[];
  languages: Language[];
  createdAt: number;
  updatedAt: number;
}
