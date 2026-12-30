export interface TrainingField { id: string; name: string; sortOrder: number; incumbent: boolean; hidden: boolean }
export interface TrainingProgram { id: string; name: string; occupationId: string; hidden: boolean }
export interface CourseRecord {
  id: string; occupationId: string; programId: string; status: string; campusId: string;
  trainingCode: string; courseName: string; courseCategory: string; recruitmentType: string;
  startDate: string; endDate: string; capacity: number | null; enrolled: number;
  views: number; ledgerVisible: boolean; imageName: string;
  formValues?: CourseFormValues;
  additionalImageNames?: string[][];
}
export interface CourseCatalog { fields: TrainingField[]; programs: TrainingProgram[]; courses: CourseRecord[] }
import type { CourseFormValues } from './course';
