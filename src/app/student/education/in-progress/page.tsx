import type { Metadata } from 'next';
import { EducationCourseList } from '@/components/student/education/EducationCourseList';
export const metadata: Metadata = { title: 'DaewooHRD | 진행중인과정' };
export default function InProgressCoursesPage() { return <EducationCourseList status="진행중" />; }
