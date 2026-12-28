import type { Metadata } from 'next';
import { CourseList } from '@/components/student/course/CourseList';
export const metadata: Metadata = { title: 'DaewooHRD | 과정목록' };
export default function CourseListPage() { return <CourseList />; }
