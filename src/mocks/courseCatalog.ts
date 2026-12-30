import type { CourseCatalog, CourseRecord } from '@/types/courseCatalog';
import type { CourseSavePayload } from '@/types/course';

const storageKey = 'daewoohrd-course-catalog-v1';
export const courseStatuses = ['임시등록', '모집중', '모집/진행', '진행중', '종료', '관리종료', '폐강'];
export const campusOptions = [{ id: 'seoul', label: '서울' }, { id: 'daegu', label: '대구' }];
export const initialCatalog: CourseCatalog = {
  fields: [
    { id: 'national', name: '국가기간전략산업', sortOrder: 1, incumbent: false, hidden: false },
    { id: 'jobseeker', name: '내일배움카드(실업자)', sortOrder: 2, incumbent: false, hidden: false },
    { id: 'worker', name: '내일배움카드(재직자)', sortOrder: 3, incumbent: true, hidden: false },
    { id: 'general', name: '일반과정', sortOrder: 4, incumbent: false, hidden: false },
  ],
  programs: [
    { id: 'computer', name: '컴퓨터활용', occupationId: 'worker', hidden: false },
    { id: 'design', name: 'UI/UX디자인', occupationId: 'national', hidden: false },
    { id: 'programming', name: '프로그래밍', occupationId: 'national', hidden: false },
    { id: 'barista', name: '바리스타', occupationId: 'jobseeker', hidden: false },
    { id: 'cooking', name: '한식 조리사', occupationId: 'general', hidden: false },
  ],
  courses: [
    ['국가기간 UI/UX 디자인 실무', 'national', 'design', '모집중', 'seoul', 'DW-2601', '2026-03-02', '2026-08-28'],
    ['웹 프로그래밍 실무', 'national', 'programming', '진행중', 'seoul', 'DW-2602', '2026-02-02', '2026-07-31'],
    ['사무 컴퓨터 활용', 'worker', 'computer', '임시등록', 'daegu', 'DW-2603', '2026-09-01', '2026-11-30'],
    ['바리스타 입문', 'jobseeker', 'barista', '모집/진행', 'daegu', 'DW-2604', '2026-04-06', '2026-06-26'],
    ['한식 조리 실습', 'general', 'cooking', '종료', 'seoul', 'DW-2505', '2025-09-01', '2025-12-19'],
    ['UI/UX 포트폴리오', 'national', 'design', '관리종료', 'daegu', 'DW-2506', '2025-07-01', '2025-11-28'],
    ['프로그래밍 기초', 'national', 'programming', '폐강', 'seoul', 'DW-2607', '2026-05-04', '2026-08-21'],
    ['컴퓨터 활용 능력', 'worker', 'computer', '모집중', 'seoul', 'DW-2608', '2026-10-01', '2026-12-24'],
  ].flatMap((row, index) => Array.from({ length: 4 }, (_, variation) => ({ id: `sample-${index + 1}-${variation}`, courseName: variation ? `${row[0]} ${variation + 1}기` : row[0], occupationId: row[1], programId: row[2], status: row[3], campusId: row[4], trainingCode: variation ? `${row[5]}-${variation + 1}` : row[5], startDate: row[6], endDate: row[7], courseCategory: '일반', recruitmentType: '기간확정', capacity: 20, enrolled: [4, 17, 0, 12, 20, 18, 0, 6][index], views: [132, 284, 12, 91, 238, 177, 31, 55][index], ledgerVisible: index % 2 === 0, imageName: '' }))),
};

export function readCatalog(): CourseCatalog {
  if (typeof window === 'undefined') return initialCatalog;
  try {
    const saved = window.localStorage.getItem(storageKey);
    if (!saved) return initialCatalog;
    const parsed: unknown = JSON.parse(saved);
    if (parsed && typeof parsed === 'object' && 'fields' in parsed && 'programs' in parsed && 'courses' in parsed && Array.isArray(parsed.fields) && Array.isArray(parsed.programs) && Array.isArray(parsed.courses)) return parsed as CourseCatalog;
  } catch { /* Storage may be unavailable in private browsing. */ }
  return initialCatalog;
}

export function writeCatalog(catalog: CourseCatalog) {
  try { window.localStorage.setItem(storageKey, JSON.stringify(catalog)); } catch { /* Keep the current page usable. */ }
  window.dispatchEvent(new Event('course-catalog-changed'));
}

export function courseFromPayload(payload: CourseSavePayload): CourseRecord {
  return { id: crypto.randomUUID(), occupationId: payload.occupationId, programId: payload.programId, status: payload.status,
    campusId: payload.campusId, trainingCode: payload.trainingCode, courseName: payload.courseName,
    courseCategory: payload.courseCategory, recruitmentType: payload.recruitmentType, startDate: payload.startDate,
    endDate: payload.endDate, capacity: payload.capacity, enrolled: 0, views: 0, ledgerVisible: false,
    imageName: payload.representativeImage?.name ?? '', formValues: serializableValues(payload), additionalImageNames: payload.additionalImageGroups.map(group => group.map(file => file.name)) };
}

function serializableValues(payload: CourseSavePayload) {
  const { representativeImage: _cover, additionalImageGroups: _groups, ...values } = payload;
  void _cover; void _groups;
  return values;
}
