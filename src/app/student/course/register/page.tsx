import type { Metadata } from 'next';
import { CourseForm } from '@/components/student/course/CourseForm';

export const metadata: Metadata = {
  title: 'DaewooHRD | 과정등록',
  description: '학생관리 과정등록',
};

export default function CourseRegisterPage() {
  return <CourseForm />;
}
