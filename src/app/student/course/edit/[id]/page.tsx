import type { Metadata } from 'next';
import { CourseEdit } from '@/components/student/course/CourseEdit';

export const metadata: Metadata = { title: 'DaewooHRD | 과정수정' };
export default async function CourseEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CourseEdit id={id} />;
}
