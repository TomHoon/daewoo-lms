'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, X } from 'lucide-react';
import { CoursePageHeader } from '@/components/student/course/CoursePageHeader';
import { useCourseCatalog } from '@/hooks/useCourseCatalog';
import { campusOptions } from '@/mocks/courseCatalog';
import type { CourseRecord } from '@/types/courseCatalog';
import './education.css';

type EducationStatus = '진행중' | '종료' | '관리종료';
interface Filters { keyword: string; occupationId: string; programId: string; campusId: string }
const initialFilters: Filters = { keyword: '', occupationId: '', programId: '', campusId: '' };
const routes: { status: EducationStatus; label: string; href: string }[] = [
  { status: '진행중', label: '진행중인과정', href: '/student/education/in-progress' },
  { status: '종료', label: '종료과정', href: '/student/education/completed' },
  { status: '관리종료', label: '관리종료과정', href: '/student/education/management-completed' },
];
const pageSize = 10;

export function EducationCourseList({ status }: { status: EducationStatus }) {
  const { catalog } = useCourseCatalog();
  const [draft, setDraft] = useState<Filters>(initialFilters);
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [sort, setSort] = useState<'recent' | 'oldest'>('recent');
  const [page, setPage] = useState(1);
  const [detail, setDetail] = useState<CourseRecord | null>(null);
  const title = routes.find(item => item.status === status)?.label ?? status;
  const programs = catalog.programs.filter(item => !draft.occupationId || item.occupationId === draft.occupationId);
  const matches = useMemo(() => catalog.courses.filter(course => course.status === status &&
    (!filters.keyword || `${course.courseName} ${course.trainingCode}`.toLocaleLowerCase().includes(filters.keyword.toLocaleLowerCase())) &&
    (!filters.occupationId || course.occupationId === filters.occupationId) &&
    (!filters.programId || course.programId === filters.programId) &&
    (!filters.campusId || course.campusId === filters.campusId))
    .sort((a, b) => sort === 'recent' ? b.startDate.localeCompare(a.startDate) : a.startDate.localeCompare(b.startDate)),
  [catalog.courses, filters, sort, status]);
  const pages = Math.max(1, Math.ceil(matches.length / pageSize));
  const currentPage = Math.min(page, pages);
  const visible = matches.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const fieldName = (id: string) => catalog.fields.find(item => item.id === id)?.name ?? '미분류';
  const programName = (id: string) => catalog.programs.find(item => item.id === id)?.name ?? '미분류';
  const campusName = (id: string) => campusOptions.find(item => item.id === id)?.label ?? '—';
  return <div className="management-page education-page">
    <CoursePageHeader title={title} section="교육관리" description="과정 상태를 기준으로 교육과정을 확인합니다." />
    <nav className="education-status-nav" aria-label="교육관리 과정 상태">{routes.map(route => <Link key={route.status} href={route.href} className={route.status === status ? 'active' : ''} aria-current={route.status === status ? 'page' : undefined}>{route.label}<span>{catalog.courses.filter(course => course.status === route.status).length}</span></Link>)}</nav>
    <section className="card management-card"><div className="management-card-title"><h2>과정 검색</h2><span>과정명 또는 훈련코드로 검색할 수 있습니다.</span></div>
      <form className="management-search education-search" onSubmit={event => { event.preventDefault(); setFilters(draft); setPage(1); }}>
        <label>과정명 · 훈련코드<input value={draft.keyword} onChange={event => setDraft(current => ({ ...current, keyword: event.target.value }))} placeholder="검색어 입력" /></label>
        <label>훈련직종<select value={draft.occupationId} onChange={event => setDraft(current => ({ ...current, occupationId: event.target.value, programId: '' }))}><option value="">전체 훈련직종</option>{catalog.fields.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
        <label>교육과정<select value={draft.programId} onChange={event => setDraft(current => ({ ...current, programId: event.target.value }))}><option value="">전체 교육과정</option>{programs.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
        <label>캠퍼스<select value={draft.campusId} onChange={event => setDraft(current => ({ ...current, campusId: event.target.value }))}><option value="">전체 캠퍼스</option>{campusOptions.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
        <div className="management-search-actions"><button className="btn primary" type="submit"><Search size={15} /> 검색</button><button className="btn secondary" type="button" onClick={() => { setDraft(initialFilters); setFilters(initialFilters); setPage(1); }}>초기화</button></div>
      </form>
    </section>
    <section className="card management-card"><div className="management-card-title education-results-title"><div><h2>{title} <span className="management-count">{matches.length}</span></h2><p>과정명을 누르면 요약 정보를 볼 수 있습니다.</p></div><label className="education-sort">정렬<select value={sort} onChange={event => { setSort(event.target.value as 'recent' | 'oldest'); setPage(1); }}><option value="recent">시작일 최신순</option><option value="oldest">시작일 오래된순</option></select></label></div>
      <div className="management-table-wrap"><table className="management-table education-table"><thead><tr><th>훈련코드</th><th>과정명</th><th>훈련직종 · 교육과정</th><th>캠퍼스</th><th>교육기간</th><th>등록학생 / 승인인원</th><th>상태</th></tr></thead><tbody>{visible.map(course => <tr key={course.id}><td data-label="훈련코드">{course.trainingCode || '—'}</td><td data-label="과정명"><button type="button" className="management-name" onClick={() => setDetail(course)}>{course.courseName || '과정명 없음'}</button></td><td data-label="분류">{fieldName(course.occupationId)}<br /><span className="education-subtext">{programName(course.programId)}</span></td><td data-label="캠퍼스">{campusName(course.campusId)}</td><td data-label="교육기간">{course.startDate || '—'}<br />~ {course.endDate || '—'}</td><td data-label="등록학생 / 승인인원">{course.enrolled} / {course.capacity ?? '—'}</td><td data-label="상태"><span className="education-status">{course.status}</span></td></tr>)}</tbody></table>{visible.length === 0 && <div className="management-empty">해당 조건의 과정이 없습니다.</div>}</div>
      <div className="management-bottom"><span className="education-results-count">총 {matches.length}개 과정</span><div className="management-pagination"><button type="button" disabled={currentPage <= 1} onClick={() => setPage(1)} aria-label="첫 페이지">«</button><button type="button" disabled={currentPage <= 1} onClick={() => setPage(currentPage - 1)} aria-label="이전 페이지">‹</button><span>{currentPage} / {pages}</span><button type="button" disabled={currentPage >= pages} onClick={() => setPage(currentPage + 1)} aria-label="다음 페이지">›</button><button type="button" disabled={currentPage >= pages} onClick={() => setPage(pages)} aria-label="마지막 페이지">»</button></div></div>
    </section>
    {detail && <div className="modal-backdrop" onClick={() => setDetail(null)}><section className="modal management-detail" role="dialog" aria-modal="true" aria-label="과정 요약" onClick={event => event.stopPropagation()}><div className="modal-title"><h2>과정 요약</h2><button type="button" className="icon-button" aria-label="닫기" onClick={() => setDetail(null)}><X size={20} /></button></div><dl><dt>과정명</dt><dd>{detail.courseName || '과정명 없음'}</dd><dt>훈련코드</dt><dd>{detail.trainingCode || '—'}</dd><dt>훈련직종</dt><dd>{fieldName(detail.occupationId)}</dd><dt>교육과정</dt><dd>{programName(detail.programId)}</dd><dt>캠퍼스</dt><dd>{campusName(detail.campusId)}</dd><dt>교육기간</dt><dd>{detail.startDate || '—'} ~ {detail.endDate || '—'}</dd><dt>등록학생</dt><dd>{detail.enrolled}명</dd><dt>승인인원</dt><dd>{detail.capacity === null ? '—' : `${detail.capacity}명`}</dd><dt>상태</dt><dd>{detail.status}</dd></dl><div className="modal-actions"><button type="button" className="btn primary" onClick={() => setDetail(null)}>닫기</button></div></section></div>}
  </div>;
}
