import type { CourseSavePayload } from '@/types/course';
import type { CourseRecord } from '@/types/courseCatalog';
import { courseFromPayload, readCatalog, writeCatalog } from '@/mocks/courseCatalog';

export function getCourse(id: string): CourseRecord | undefined {
  return readCatalog().courses.find(course => course.id === id);
}

export async function saveCourse(payload: CourseSavePayload, id?: string): Promise<CourseRecord> {
  const current = readCatalog();
  const next = courseFromPayload(payload);
  const previous = id ? current.courses.find(course => course.id === id) : undefined;
  const course = previous ? {
    ...next, id: previous.id, enrolled: previous.enrolled, views: previous.views,
    ledgerVisible: previous.ledgerVisible,
    imageName: payload.representativeImage?.name ?? previous.imageName,
    additionalImageNames: payload.additionalImageGroups.some(group => group.length) ? next.additionalImageNames : previous.additionalImageNames,
  } : next;
  writeCatalog({ ...current, courses: previous ? current.courses.map(item => item.id === id ? course : item) : [course, ...current.courses] });
  return course;
}
