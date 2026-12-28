export interface CourseContent {
  title: string;
  content: string;
  sortOrder: number;
}

export interface CustomCourseField {
  name: string;
  value: string;
}

export interface CourseFormValues {
  showBasicDescription: boolean;
  occupationId: string;
  programId: string;
  status: string;
  campusId: string;
  trainingCode: string;
  courseName: string;
  courseCategory: string;
  courseNameColor: string;
  recruitmentType: string;
  startDate: string;
  endDate: string;
  tuitionFee: number;
  tuitionVisibility: string;
  governmentSupport: number;
  personalCostDescription: string;
  allowanceType: string;
  allowanceAmount: number;
  feeAllowanceDescription: string;
  classStartTime: string;
  classEndTime: string;
  dailyHours: number | null;
  classDays: number | null;
  capacity: number | null;
  weekdays: string[];
  location: string;
  leadTeacherId: string;
  teacherIds: string[];
  hrdLink: string;
  customFields: CustomCourseField[];
  contents: CourseContent[];
}

export interface UploadedImage {
  id: string;
  file: File;
  previewUrl: string;
}

export interface ImageGroup {
  id: string;
  images: UploadedImage[];
}

export interface CourseSavePayload extends CourseFormValues {
  representativeImage: File | null;
  additionalImageGroups: File[][];
}

export type CourseFormErrors = Record<string, string>;
