import type { Metadata } from 'next';
import { EducationCourseList } from '@/components/student/education/EducationCourseList';
export const metadata: Metadata = { title: 'DaewooHRD | 종료과정' };
export default function CompletedCoursesPage() { return <EducationCourseList status="종료" />; }
