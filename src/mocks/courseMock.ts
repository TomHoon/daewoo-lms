import type { CourseFormValues, CourseSavePayload } from '@/types/course';
import { courseFromPayload, readCatalog, writeCatalog } from './courseCatalog';

export const teacherOptions = [
  { id: 't1', name: '김도윤' }, { id: 't2', name: '이서연' }, { id: 't3', name: '박지훈' },
  { id: 't4', name: '최하린' }, { id: 't5', name: '정민수' }, { id: 't6', name: '한지우' },
  { id: 't7', name: '윤서준' }, { id: 't8', name: '강유나' }, { id: 't9', name: '오현우' },
  { id: 't10', name: '임수아' }, { id: 't11', name: '송재원' }, { id: 't12', name: '배다은' },
];

// 업무 정책이 확정되면 이 목록에서 필수 항목을 지정합니다.
export const requiredCourseFields: (keyof CourseFormValues)[] = [];

export async function saveCourseMock(payload: CourseSavePayload): Promise<{ id: string }> {
  await new Promise(resolve => setTimeout(resolve, 350));
  const course = courseFromPayload(payload);
  const catalog = readCatalog();
  writeCatalog({ ...catalog, courses: [course, ...catalog.courses] });
  return { id: course.id };
}
