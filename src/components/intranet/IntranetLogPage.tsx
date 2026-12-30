'use client';

import { useMemo, useState } from 'react';
import type { IntranetModule } from '@/config/intranetModules';
import { mockAccessLogs } from '@/services/intranetLogService';
import { ModuleHeader } from './ModuleHeader';
import './intranet.css';

export function IntranetLogPage({ module }: { module: IntranetModule }) {
  const [year, setYear] = useState('전체'); const [month, setMonth] = useState('전체'); const [day, setDay] = useState('전체');
  const filtered = useMemo(() => mockAccessLogs.filter(log => (year === '전체' || log.date.startsWith(year)) && (month === '전체' || log.date.slice(5, 7) === month) && (day === '전체' || log.date.slice(8, 10) === day)), [year, month, day]);
  const keyFor = (date: string, user: string) => module.slug === 'jlog-year' ? date.slice(0, 4) : module.slug === 'jlog-month' ? date.slice(5, 7) + '월' : module.slug === 'jlog-day' ? date.slice(8, 10) + '일' : module.slug === 'jlog-hour' ? date.slice(11, 13) + '시' : user;
  const grouped = useMemo(() => {
    const counts = new Map<string, number>();
    filtered.forEach(log => { const key = keyFor(log.date, log.user); counts.set(key, (counts.get(key) ?? 0) + 1); });
    return [...counts].sort((a, b) => a[0].localeCompare(b[0], 'ko-KR'));
  }, [filtered, module.slug]);
  const max = Math.max(1, ...grouped.map(([, count]) => count));
  return <div className="intra-page"><ModuleHeader module={module} description="가상 접속 기록을 기준으로 집계합니다." /><div className="intra-log-filters"><label>연도<select value={year} onChange={event => { setYear(event.target.value); setMonth('전체'); setDay('전체'); }}><option>전체</option>{[2024, 2025, 2026].map(value => <option key={value}>{value}</option>)}</select></label><label>월<select value={month} onChange={event => { setMonth(event.target.value); setDay('전체'); }}><option>전체</option>{Array.from({ length: 12 }, (_, index) => String(index + 1).padStart(2, '0')).map(value => <option key={value}>{value}</option>)}</select></label><label>일<select value={day} onChange={event => setDay(event.target.value)}><option>전체</option>{Array.from({ length: 31 }, (_, index) => String(index + 1).padStart(2, '0')).map(value => <option key={value}>{value}</option>)}</select></label><button className="btn secondary" onClick={() => { setYear('전체'); setMonth('전체'); setDay('전체'); }}>초기화</button></div>
    <div className="intra-stat-grid"><div><span>조회 기록</span><strong>{filtered.length.toLocaleString()}</strong></div><div><span>가상 사용자</span><strong>{new Set(filtered.map(log => log.user)).size.toLocaleString()}</strong></div><div><span>접속 시스템</span><strong>{new Set(filtered.map(log => log.system)).size.toLocaleString()}</strong></div></div>
    {module.slug === 'jlog' ? <div className="intra-table-wrap"><table className="intra-table"><thead><tr>{['회원정보/접속IP', '시스템', '검색어', '날짜'].map(label => <th key={label}>{label}</th>)}</tr></thead><tbody>{filtered.slice(0, 30).map(log => <tr key={log.id}><td>{log.user}<small>{log.ip}</small></td><td>{log.system}</td><td>{log.query || '—'}</td><td>{log.date}</td></tr>)}</tbody></table></div> : <section className="card intra-chart"><h2>{module.title} 접속 추이</h2><div className="intra-bars">{grouped.map(([label, count]) => <div className="intra-bar-row" key={label}><span>{label}</span><div><i style={{ width: `${count / max * 100}%` }} /></div><strong>{count.toLocaleString()} <small>({filtered.length ? (count / filtered.length * 100).toFixed(1) : '0.0'}%)</small></strong></div>)}</div>{grouped.length === 0 && <p className="intra-empty">해당 기간의 기록이 없습니다.</p>}</section>}
  </div>;
}
