'use client';

import { useEffect, useMemo, useState } from 'react';
import type { StudentModule } from '@/config/studentModules';
import { useCourseCatalog } from '@/hooks/useCourseCatalog';
import { readWork, type WorkRecord } from '@/services/studentWorkService';
import { WorkPageHeader } from './WorkPageHeader';
import './work.css';

export function WorkLedgerPage({ module }: { module: StudentModule }) {
  const { catalog } = useCourseCatalog();
  const names = useMemo(() => catalog.courses.map(course => course.courseName), [catalog.courses]);
  const [records, setRecords] = useState<WorkRecord[]>([]);
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  useEffect(() => setRecords(readWork(module, names)), [module, names]);
  const filtered = records.filter(record => Object.values(record.values).some(value => value.toLowerCase().includes(query.toLowerCase())));
  return <div className="work-page"><WorkPageHeader module={module} description="문서철의 항목과 결재 정보를 확인합니다." action={<button className="btn secondary" onClick={() => window.print()}>인쇄</button>} />
    <section className="card work-ledger-search"><label>문서 검색<input value={query} onChange={event => setQuery(event.target.value)} placeholder="제목 또는 과정 검색" /></label><span>{filtered.length.toLocaleString()}건</span></section>
    <div className="work-ledger-grid">{filtered.map(record => <article className="card work-ledger-card" key={record.id}><div className="work-ledger-meta"><span>{record.values['접수일'] || record.values['발송일'] || record.createdAt}</span><span>{module.title}</span></div><h2>{record.values['제목'] || '제목 없음'}</h2><p>{record.values['과정'] || record.values['담당'] || '과정 정보 없음'}</p><button className="btn secondary" onClick={() => setOpenId(openId === record.id ? null : record.id)}>{openId === record.id ? '접기' : '문서 정보 보기'}</button>{openId === record.id && <dl>{module.columns.filter(field => field !== '제목').map(field => <div key={field}><dt>{field}</dt><dd>{record.values[field] || '—'}</dd></div>)}</dl>}</article>)}</div>
    {filtered.length === 0 && <div className="card work-empty">검색 결과가 없습니다.</div>}
  </div>;
}
