import { collectionFor, intranetModule, type IntranetModule } from '@/config/intranetModules';

export interface IntranetRecord { id: string; createdAt: string; values: Record<string, string>; status?: string }
const storageKey = (slug: string) => `lms-intranet-${collectionFor(slug)}-v1`;
const titles = ['교육 운영 안내', '정기 점검 결과', '시설 이용 안내', '업무 협조 요청', '훈련 일정 공지'];

function mockValue(label: string, index: number): string {
  if (label === '연') return String(2023 + index % 4);
  if (label === '월') return String(index % 12 + 1);
  if (label === '일') return String(index % 27 + 1);
  if (/제목|페이지명|메뉴명|게시판명|배너명|연혁/.test(label)) return `${titles[index % titles.length]} ${index + 1}`;
  if (/이름|작성자|직원명|회원/.test(label)) return `가상 사용자 ${index % 8 + 1}`;
  if (/아이디|게시판코드|배너코드|팝업코드/.test(label)) return `demo${String(index + 1).padStart(3, '0')}`;
  if (/메일/.test(label)) return `demo${index + 1}@example.test`;
  if (/연락처|전화|팩스/.test(label)) return `010-0000-${String(index + 1).padStart(4, '0')}`;
  if (/날짜|등록일|가입일|접속|근무일|생일/.test(label)) return `2026-${String(index % 12 + 1).padStart(2, '0')}-${String(index % 27 + 1).padStart(2, '0')}`;
  if (/상태|사용여부|출력여부|노출/.test(label)) return index % 3 === 0 ? '대기' : '사용';
  if (/레벨/.test(label)) return ['관리자', '직원', '일반'][index % 3];
  if (/포인트|횟수|로그인|조회|번호/.test(label)) return String(index + 1);
  if (/이미지/.test(label)) return '이미지 없음';
  if (/링크/.test(label)) return `https://example.test/page/${index + 1}`;
  return `${label} ${index + 1}`;
}

export function seedIntranet(module: IntranetModule): IntranetRecord[] {
  const count = module.kind === 'settings' ? 1 : module.kind === 'form' || module.kind === 'sort' ? 0 : 24;
  return Array.from({ length: count }, (_, index) => ({
    id: `${collectionFor(module.slug)}-${index + 1}`,
    createdAt: `2026-${String(index % 12 + 1).padStart(2, '0')}-${String(index % 27 + 1).padStart(2, '0')}`,
    status: index % 3 === 0 ? '대기' : '사용',
    values: { ...Object.fromEntries([...new Set([...module.columns, ...module.fields.map(field => field.name)])].map(label => [label, module.kind === 'settings' ? '' : mockValue(label, index)])), ...(module.kind === 'board' ? { 내용: `가상 업무 안내 ${index + 1}입니다.`, 고정: index === 0 ? '예' : '아니오' } : {}) },
  }));
}

export function readIntranet(module: IntranetModule): IntranetRecord[] {
  try { const stored = localStorage.getItem(storageKey(module.slug)); if (stored) { const data: unknown = JSON.parse(stored); if (Array.isArray(data)) return data as IntranetRecord[]; } } catch { /* Use mock data when storage is unavailable. */ }
  return seedIntranet(intranetModule(collectionFor(module.slug)) ?? module);
}
export function writeIntranet(module: IntranetModule, records: IntranetRecord[]) { localStorage.setItem(storageKey(module.slug), JSON.stringify(records)); }
export function exportIntranetCsv(module: IntranetModule, records: IntranetRecord[]) {
  const columns = module.columns.length ? module.columns : module.fields.map(field => field.label);
  const csv = '\ufeff' + [columns, ...records.map(record => columns.map(column => record.values[column] ?? ''))].map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const anchor = document.createElement('a'); anchor.href = url; anchor.download = `intranet-${module.slug}.csv`; anchor.click(); URL.revokeObjectURL(url);
}
