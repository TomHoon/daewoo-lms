'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Download, Plus, Search } from 'lucide-react';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { useCourseCatalog } from '@/hooks/useCourseCatalog';
import { useWorkspace } from '@/hooks/useWorkspace';
import { campusOptions, courseStatuses } from '@/mocks/courseCatalog';
import { teacherOptions } from '@/mocks/courseMock';
import { sanitizeCourseHtml } from '@/lib/sanitizeCourseHtml';
import type { CourseRecord } from '@/types/courseCatalog';
import { CoursePageHeader } from './CoursePageHeader';

interface Filters { keyword: string; start: string; end: string; occupationId: string; programId: string; status: string; campusId: string }
const emptyFilters: Filters = { keyword: '', start: '', end: '', occupationId: '', programId: '', status: '', campusId: '' };
const pageSize = 10;

export function CourseList() {
  const { catalog, updateCatalog, ready } = useCourseCatalog();
  const { showToast } = useWorkspace();
  const [draft, setDraft] = useState<Filters>(emptyFilters);
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [tab, setTab] = useState('');
  const [sort, setSort] = useState<{ key: 'courseName' | 'startDate' | 'enrolled' | 'views'; direction: 1 | -1 }>({ key: 'startDate', direction: -1 });
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const [detail, setDetail] = useState<CourseRecord | null>(null);
  const [confirm, setConfirm] = useState<'delete' | 'copy' | 'status' | null>(null);
  const [bulkStatus, setBulkStatus] = useState('임시등록');
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const occupationId = params.get('occupationId') ?? '';
    const programId = params.get('programId') ?? '';
    if (occupationId || programId) { setDraft({ ...emptyFilters, occupationId, programId }); setFilters({ ...emptyFilters, occupationId, programId }); }
    const flash = window.sessionStorage.getItem('course-flash');
    if (flash) { showToast(flash); window.sessionStorage.removeItem('course-flash'); }
  }, [showToast]);
  const programs = catalog.programs.filter(item => !item.hidden);
  const filtered = useMemo(() => catalog.courses.filter(course =>
    (!filters.keyword || `${course.courseName} ${course.trainingCode}`.toLocaleLowerCase().includes(filters.keyword.toLocaleLowerCase())) &&
    (!filters.start || course.endDate >= filters.start) && (!filters.end || course.startDate <= filters.end) &&
    (!filters.occupationId || course.occupationId === filters.occupationId) &&
    (!filters.programId || course.programId === filters.programId) &&
    (!filters.status || course.status === filters.status) && (!tab || course.status === tab) &&
    (!filters.campusId || course.campusId === filters.campusId)).sort((a, b) => String(a[sort.key]).localeCompare(String(b[sort.key]), 'ko', { numeric: true }) * sort.direction), [catalog.courses, filters, tab, sort]);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((Math.min(page, pages) - 1) * pageSize, Math.min(page, pages) * pageSize);
  const allVisibleSelected = visible.length > 0 && visible.every(item => selected.includes(item.id));
  function toggleSort(key: typeof sort.key) { setSort(current => ({ key, direction: current.key === key && current.direction === 1 ? -1 : 1 })); setPage(1); }
  function setDraftField<K extends keyof Filters>(key: K, value: Filters[K]) { setDraft(current => ({ ...current, [key]: value })); }
  function changeCourse(id: string, change: Partial<CourseRecord>) { updateCatalog(current => ({ ...current, courses: current.courses.map(item => item.id === id ? { ...item, ...change, formValues: item.formValues ? { ...item.formValues, ...(change.status ? { status: change.status } : {}) } : undefined } : item) })); showToast('Mock 데이터가 변경되었습니다.'); }
  function toggleSelected(id: string) { setSelected(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]); }
  function act() {
    if (confirm === 'delete') updateCatalog(current => ({ ...current, courses: current.courses.filter(item => !selected.includes(item.id)) }));
    if (confirm === 'copy') updateCatalog(current => ({ ...current, courses: [...selected.map(id => current.courses.find(item => item.id === id)).filter((item): item is CourseRecord => !!item).map(item => ({ ...item, id: crypto.randomUUID(), courseName: `${item.courseName} (복사본)`, enrolled: 0, views: 0, status: '임시등록', formValues: item.formValues ? { ...item.formValues, courseName: `${item.courseName} (복사본)`, status: '임시등록' } : undefined })), ...current.courses] }));
    if (confirm === 'status') updateCatalog(current => ({ ...current, courses: current.courses.map(item => selected.includes(item.id) ? { ...item, status: bulkStatus, formValues: item.formValues ? { ...item.formValues, status: bulkStatus } : undefined } : item) }));
    showToast(confirm === 'delete' ? '선택한 과정을 삭제했습니다.' : confirm === 'copy' ? '선택한 과정을 복사했습니다.' : '선택한 과정의 상태를 수정했습니다.'); setSelected([]); setConfirm(null);
  }
  function exportCsv() {
    const rows = [['상태', '캠퍼스', '훈련코드', '과정명', '시작일', '종료일', '등록학생', '조회수'], ...filtered.map(course => [course.status, campusOptions.find(item => item.id === course.campusId)?.label ?? '', course.trainingCode, course.courseName, course.startDate, course.endDate, String(course.enrolled), String(course.views)])];
    const csv = '\ufeff' + rows.map(row => row.map(value => `"${value.replaceAll('"', '""')}"`).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'course-list.csv'; anchor.click(); URL.revokeObjectURL(url);
  }
  return <div className="management-page">
    <CoursePageHeader title="과정목록" description="등록된 교육과정을 검색하고 운영 상태를 관리합니다." action={<Link className="btn primary" href="/student/course/register"><Plus size={16} /> 과정등록</Link>} />
    <section className="card management-card"><div className="management-card-title"><h2>과정 검색</h2><span>교육기간과 겹치는 과정을 찾습니다.</span></div>
      <form id="course-search" className="management-search-main" onSubmit={event => { event.preventDefault(); setFilters(draft); setPage(1); setSelected([]); }}>
        <label>과정명 또는 훈련코드<input value={draft.keyword} onChange={event => setDraftField('keyword', event.target.value)} placeholder="과정명, 훈련코드로 검색" /></label>
        <button className="btn primary" type="submit"><Search size={15} /> 검색</button><button className="btn secondary" type="button" onClick={() => { setDraft(emptyFilters); setFilters(emptyFilters); setTab(''); setPage(1); setSelected([]); }}>초기화</button>
      </form>
      <details className="management-advanced"><summary>상세 검색</summary><div className="management-search">
        <label>교육 시작일<input type="date" value={draft.start} onChange={event => setDraftField('start', event.target.value)} /></label>
        <label>교육 종료일<input type="date" value={draft.end} onChange={event => setDraftField('end', event.target.value)} /></label>
        <label>훈련직종<select value={draft.occupationId} onChange={event => setDraft(current => ({ ...current, occupationId: event.target.value, programId: '' }))}><option value="">훈련직종선택</option>{catalog.fields.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
        <label>교육과정<select value={draft.programId} onChange={event => setDraftField('programId', event.target.value)}><option value="">교육과정선택</option>{programs.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
        <label>교육상태<select value={draft.status} onChange={event => setDraftField('status', event.target.value)}><option value="">전체보기</option>{courseStatuses.map(status => <option key={status}>{status}</option>)}</select></label>
        <label>캠퍼스<select value={draft.campusId} onChange={event => setDraftField('campusId', event.target.value)}><option value="">전체 캠퍼스</option>{campusOptions.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
        <div className="management-search-actions"><button className="btn secondary" type="submit" form="course-search"><Search size={15} /> 조건 적용</button></div>
      </div></details>
    </section>
    <section className="card management-card"><div className="management-card-title management-list-title"><div><h2>교육과정 <span className="management-count">{filtered.length}</span></h2><p>선택한 과정은 복사하거나 삭제할 수 있습니다.</p></div><button className="btn secondary" type="button" onClick={exportCsv}><Download size={15} /> CSV 다운로드</button></div>
      <div className="management-tabs" role="group" aria-label="교육상태별 보기">{['', ...courseStatuses].map(status => <button key={status} type="button" className={tab === status ? 'selected' : ''} onClick={() => { setTab(status); setPage(1); setSelected([]); }}>{status || '전체'}</button>)}</div>
      <p className="management-scroll-note">표를 좌우로 스크롤하면 모든 항목을 볼 수 있습니다.</p><div className="management-table-wrap" role="region" aria-label="교육과정 목록, 가로 스크롤 가능" tabIndex={0}>{!ready ? Array.from({ length: 5 }, (_, index) => <div className="management-skeleton" key={index} />) : <table className="management-table"><thead><tr><th><input type="checkbox" aria-label="현재 페이지 전체 선택" checked={allVisibleSelected} onChange={() => setSelected(current => allVisibleSelected ? current.filter(id => !visible.some(item => item.id === id)) : [...new Set([...current, ...visible.map(item => item.id)])])} /></th><th>교육상태</th><th>운영대장</th><th>캠퍼스</th><th>훈련코드</th><th>이미지</th><th><button type="button" onClick={() => toggleSort('courseName')}>분류 및 과정명 ↕</button></th><th>기간타입</th><th><button type="button" onClick={() => toggleSort('startDate')}>과정기간 ↕</button></th><th><button type="button" onClick={() => toggleSort('enrolled')}>등록학생 ↕</button></th><th><button type="button" onClick={() => toggleSort('views')}>클릭수 ↕</button></th><th>입학</th><th>교육</th><th>관리</th></tr></thead><tbody>{visible.map(course => <tr key={course.id}><td><input type="checkbox" aria-label={`${course.courseName} 선택`} checked={selected.includes(course.id)} onChange={() => toggleSelected(course.id)} /></td><td data-label="교육상태"><span className="management-status" data-status={course.status}>{course.status}</span><select aria-label={`${course.courseName} 교육상태`} value={course.status} onChange={event => changeCourse(course.id, { status: event.target.value })}>{courseStatuses.map(status => <option key={status}>{status}</option>)}</select></td><td data-label="운영대장"><select aria-label={`${course.courseName} 운영대장 출력여부`} value={course.ledgerVisible ? '출력' : '숨김'} onChange={event => changeCourse(course.id, { ledgerVisible: event.target.value === '출력' })}><option>숨김</option><option>출력</option></select></td><td data-label="캠퍼스">{campusOptions.find(item => item.id === course.campusId)?.label ?? '—'}</td><td data-label="훈련코드">{course.trainingCode || '—'}</td><td data-label="이미지"><span className="management-thumbnail">{course.imageName ? '이미지' : '없음'}</span></td><td data-label="과정명"><small>{catalog.fields.find(item => item.id === course.occupationId)?.name ?? '미분류'} · {catalog.programs.find(item => item.id === course.programId)?.name ?? '미분류'}</small><button className="management-name" type="button" title={course.courseName} onClick={() => setDetail(course)}>{course.courseName || '과정명 없음'}</button></td><td data-label="기간타입">{course.recruitmentType}</td><td data-label="과정기간">{course.startDate || '—'}<br />~ {course.endDate || '—'}</td><td data-label="등록학생">{course.enrolled}명</td><td data-label="클릭수">{course.views}</td><td data-label="입학"><button className="management-text-button" onClick={() => setDetail(course)}>보기</button></td><td data-label="교육"><button className="management-text-button" onClick={() => setDetail(course)}>보기</button></td><td data-label="관리"><div className="management-row-actions"><button className="management-text-button" onClick={() => setDetail(course)}>상세</button><Link href={`/student/course/edit/${course.id}`}>수정</Link><button onClick={() => { setSelected([course.id]); setConfirm('delete'); }}>삭제</button></div></td></tr>)}</tbody></table>}{ready && visible.length === 0 && <div className="management-empty">검색 결과가 없습니다.</div>}</div>
      <div className="management-bottom"><div className="management-bulk"><span>{selected.length}개 선택</span><button className="btn secondary" disabled={!selected.length} onClick={() => setConfirm('copy')}>복사</button><Link className={"btn secondary" + (selected.length !== 1 ? " disabled-link" : "")} aria-disabled={selected.length !== 1} tabIndex={selected.length === 1 ? 0 : -1} href={selected.length === 1 ? `/student/course/edit/${selected[0]}` : "#"}>선택 수정</Link><button className="btn secondary" disabled={!selected.length} onClick={() => setConfirm('status')}>상태 수정</button><button className="btn secondary" disabled={!selected.length} onClick={() => setConfirm('delete')}>삭제</button></div><div className="management-pagination"><button disabled={page <= 1} onClick={() => setPage(1)} aria-label="첫 페이지">«</button><button disabled={page <= 1} onClick={() => setPage(page - 1)} aria-label="이전 페이지">‹</button><span>{Math.min(page, pages)} / {pages}</span><button disabled={page >= pages} onClick={() => setPage(page + 1)} aria-label="다음 페이지">›</button><button disabled={page >= pages} onClick={() => setPage(pages)} aria-label="마지막 페이지">»</button></div></div>
    </section>
    {detail && <div className="modal-backdrop" onClick={() => setDetail(null)}><section className="modal management-detail" role="dialog" aria-modal="true" aria-label="과정 정보" onClick={event => event.stopPropagation()}><div className="modal-title"><h2>과정 정보</h2><button className="icon-button" onClick={() => setDetail(null)} aria-label="닫기">×</button></div><dl><dt>과정명</dt><dd>{detail.courseName}</dd><dt>교육상태</dt><dd>{detail.status}</dd><dt>분류</dt><dd>{catalog.fields.find(item => item.id === detail.occupationId)?.name ?? '—'} · {catalog.programs.find(item => item.id === detail.programId)?.name ?? '—'}</dd><dt>캠퍼스</dt><dd>{campusOptions.find(item => item.id === detail.campusId)?.label ?? '—'}</dd><dt>과정기간</dt><dd>{detail.startDate || '—'} ~ {detail.endDate || '—'}</dd><dt>등록학생</dt><dd>{detail.enrolled}명</dd><dt>승인인원</dt><dd>{detail.capacity ?? '—'}명</dd><dt>훈련코드</dt><dd>{detail.trainingCode || '—'}</dd><dt>교육장소</dt><dd>{detail.formValues?.location || '—'}</dd><dt>수업시간</dt><dd>{detail.formValues?.classStartTime || '—'} ~ {detail.formValues?.classEndTime || '—'}</dd><dt>수업요일</dt><dd>{detail.formValues?.weekdays.join(', ') || '—'}</dd><dt>담임교사</dt><dd>{teacherOptions.find(item => item.id === detail.formValues?.leadTeacherId)?.name || '—'}</dd><dt>수강료</dt><dd>{detail.formValues?.tuitionFee?.toLocaleString() ?? '—'}원</dd><dt>훈련수당</dt><dd>{detail.formValues?.allowanceAmount?.toLocaleString() ?? '—'}원</dd><dt>대표이미지</dt><dd>{detail.imageName || '—'}</dd></dl>{detail.formValues?.contents.filter(item => item.content.trim()).map(item => <section className="management-detail-content" key={item.sortOrder}><h3>{item.title || '상세내용'}</h3><div dangerouslySetInnerHTML={{ __html: sanitizeCourseHtml(item.content) }} /></section>)}<div className="modal-actions"><Link className="btn secondary" href={`/student/course/edit/${detail.id}`}>수정</Link><button className="btn primary" onClick={() => setDetail(null)}>닫기</button></div></section></div>}
    {confirm === 'status' ? <div className="modal-backdrop" onClick={() => setConfirm(null)}><section className="modal" role="dialog" aria-modal="true" aria-label="선택 과정 상태 수정" onClick={event => event.stopPropagation()}><div className="modal-title"><h2>교육상태 수정</h2></div><p>{selected.length}개 과정에 적용할 상태를 선택해 주세요.</p><select className="management-modal-select" value={bulkStatus} onChange={event => setBulkStatus(event.target.value)}>{courseStatuses.map(status => <option key={status}>{status}</option>)}</select><div className="modal-actions"><button className="btn secondary" onClick={() => setConfirm(null)}>취소</button><button className="btn primary" onClick={act}>수정</button></div></section></div> : confirm && <ConfirmDialog title={confirm === 'delete' ? '선택한 과정을 삭제할까요?' : '선택한 과정을 복사할까요?'} description={`${selected.length}개 과정의 Mock 데이터가 ${confirm === 'delete' ? '삭제' : '복사'}됩니다.`} confirmLabel={confirm === 'delete' ? '삭제' : '복사'} onConfirm={act} onClose={() => setConfirm(null)} />}
  </div>;
}
