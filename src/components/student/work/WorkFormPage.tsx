'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { StudentModule } from '@/config/studentModules';
import { useCourseCatalog } from '@/hooks/useCourseCatalog';
import { useWorkspace } from '@/hooks/useWorkspace';
import { readWork, writeWork } from '@/services/studentWorkService';
import { WorkPageHeader } from './WorkPageHeader';
import './work.css';

const groups: Record<string, { title: string; fields: string[] }[]> = {
  'job-offer-add': [
    { title: '기업 정보', fields: ['회사명', '사업자번호', '업태/종목', '대표자명', '주소'] },
    { title: '담당자 및 연락처', fields: ['담당자', '휴대폰', '연락처', '팩스', '메일주소'] },
    { title: '채용 조건', fields: ['고용형태', '모집인원', '상시근로자수', '근무부서', '담당업무', '근무시간', '급여', '모집시작일', '모집종료일'] },
  ],
  'job-seeker-add': [
    { title: '구직 정보', fields: ['구직제목', '지원분야', '경력구분', '근무형태', '희망연봉', '비공개'] },
    { title: '인적 사항', fields: ['이름', '생년월일', '성별', '내/외국인', '대표연락처', '추가연락처', '메일주소', '주소'] },
    { title: '학력 및 경력', fields: ['최종학력', '졸업구분', '직장명', '근무부서'] },
  ],
  'attendance-import': [{ title: '출결 파일', fields: ['직종구분', '엑셀파일명'] }],
};

const choices: Record<string, string[]> = {
  고용형태: ['정규직', '계약직', '시간제', '인턴'], 경력구분: ['신입', '경력', '무관'], 근무형태: ['상근', '교대', '재택'], 비공개: ['공개', '비공개'], 성별: ['남', '여'], '내/외국인': ['내국인', '외국인'], 졸업구분: ['졸업', '재학', '중퇴', '수료'], 직종구분: ['국기', '내일배움카드', '일반'],
};
const required: Record<string, string[]> = { 'job-offer-add': ['회사명', '담당자'], 'job-seeker-add': ['구직제목', '이름'], 'attendance-import': ['직종구분', '엑셀파일명'] };
const linkedList: Record<string, string> = { 'job-offer-add': 'job-offers', 'job-seeker-add': 'job-seekers' };

export function WorkFormPage({ module }: { module: StudentModule }) {
  const { catalog } = useCourseCatalog();
  const { showToast } = useWorkspace();
  const names = useMemo(() => catalog.courses.map(course => course.courseName), [catalog.courses]);
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const [fileCount, setFileCount] = useState<number | null>(null);
  const dirty = Object.values(values).some(Boolean) && !saved;

  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => { if (dirty) event.preventDefault(); };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const update = (field: string, value: string) => {
    setValues(current => ({ ...current, [field]: value }));
    setErrors(current => ({ ...current, [field]: '' }));
    setSaved(false);
  };
  const save = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors = Object.fromEntries((required[module.slug] ?? []).filter(field => !values[field]?.trim()).map(field => [field, '필수 항목을 입력해 주세요.']));
    if (values['모집시작일'] && values['모집종료일'] && values['모집시작일'] > values['모집종료일']) nextErrors['모집종료일'] = '시작일 이후 날짜를 선택해 주세요.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    const nextValues = { ...values };
    if (module.slug === 'job-offer-add') { nextValues['업체명'] = values['회사명']; nextValues['모집기간'] = [values['모집시작일'], values['모집종료일']].filter(Boolean).join(' ~ '); }
    if (module.slug === 'job-seeker-add') nextValues['구직자/지원분야/구직제목'] = [values['이름'], values['지원분야'], values['구직제목']].filter(Boolean).join(' / ');
    const records = readWork(module, names);
    writeWork(module, [{ id: crypto.randomUUID(), createdAt: new Date().toISOString().slice(0, 10), values: nextValues }, ...records]);
    setSaved(true); setValues({}); setFileCount(null);
    showToast('Mock 데이터에 저장했습니다.');
  };
  const list = linkedList[module.slug];
  return <div className="work-page"><WorkPageHeader module={module} description="필요한 정보를 섹션별로 입력해 주세요." action={list ? <Link className="btn secondary" href={`/student/work/${list}`} onClick={event => { if (dirty && !window.confirm('작성 중인 내용을 버리고 이동할까요?')) event.preventDefault(); }}>목록 보기</Link> : undefined} />
    <form className="work-editor" onSubmit={save}>
      {(groups[module.slug] ?? []).map(group => <section className="card work-editor-section" key={group.title}><div className="work-title"><h2>{group.title}</h2></div><div className="work-form">{group.fields.map(field => <label key={field}>{field}{required[module.slug]?.includes(field) && <em>필수</em>}
        {field === '엑셀파일명' ? <input type="file" accept=".csv,.xlsx,.xls" onChange={async event => { const file = event.target.files?.[0]; update(field, file?.name ?? ''); setFileCount(file?.name.endsWith('.csv') ? (await file.text()).trim().split(/\r?\n/).length - 1 : null); }} /> :
        choices[field] ? <select value={values[field] ?? ''} onChange={event => update(field, event.target.value)}><option value="">선택</option>{choices[field].map(option => <option key={option}>{option}</option>)}</select> :
        field.includes('과정') ? <select value={values[field] ?? ''} onChange={event => update(field, event.target.value)}><option value="">선택</option>{names.map(name => <option key={name}>{name}</option>)}</select> :
        <input type={field.includes('일') || field.includes('생년월일') ? 'date' : field === '메일주소' ? 'email' : 'text'} value={values[field] ?? ''} onChange={event => update(field, event.target.value)} />}
        {errors[field] && <small className="work-error" role="alert">{errors[field]}</small>}
      </label>)}</div>{group.title === '출결 파일' && <p className="work-help">CSV 행 수는 {fileCount === null ? '파일 선택 후 표시됩니다' : `${fileCount}건입니다`}. 실제 서버 반영 없이 파일명과 유형만 Mock 데이터에 저장합니다.</p>}</section>)}
      <div className="work-editor-actions"><button className="btn secondary" type="button" onClick={() => { if (!dirty || window.confirm('작성 중인 내용을 지울까요?')) { setValues({}); setErrors({}); } }}>초기화</button><button className="btn primary" type="submit">저장</button></div>
    </form>
  </div>;
}
