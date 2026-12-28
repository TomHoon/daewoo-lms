import type { Metadata } from 'next';
import { EducationCourseList } from '@/components/student/education/EducationCourseList';
export const metadata: Metadata = { title: 'DaewooHRD | 관리종료과정' };
export default function ManagementCompletedCoursesPage() { return <EducationCourseList status="관리종료" />; }
