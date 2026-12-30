'use client';

import { useEffect, useMemo, useState } from 'react';
import type { StudentModule } from '@/config/studentModules';
import { useCourseCatalog } from '@/hooks/useCourseCatalog';
import { useWorkspace } from '@/hooks/useWorkspace';
import { readWork, writeWork, type WorkRecord } from '@/services/studentWorkService';
import { WorkPageHeader } from './WorkPageHeader';
import './work.css';

export function WorkSettingsPage({ module }: { module: StudentModule }) {
  const { catalog } = useCourseCatalog();
  const { showToast } = useWorkspace();
  const names = useMemo(() => catalog.courses.map(course => course.courseName), [catalog.courses]);
  const fields = module.fields ?? module.columns.filter(field => !['번호', '관리', '서명인쇄', '서명건수', '항목수'].includes(field));
  const [records, setRecords] = useState<WorkRecord[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  useEffect(() => { setRecords(readWork(module, names)); }, [module, names]);
  const begin = (record?: WorkRecord) => { setActive(record?.id ?? 'new'); setValues(record ? { ...record.values } : {}); setError(''); };
  const save = (event: React.FormEvent) => {
    event.preventDefault();
    if (!values[fields[0]]?.trim()) { setError(`${fields[0]}을(를) 입력해 주세요.`); return; }
    const row = { id: active === 'new' ? crypto.randomUUID() : active!, createdAt: new Date().toISOString().slice(0, 10), values };
    const next = active === 'new' ? [...records, row] : records.map(record => record.id === active ? row : record);
    writeWork(module, next); setRecords(next); setActive(null); showToast('Mock 설정을 저장했습니다.');
  };
  return <div className="work-page"><WorkPageHeader module={module} description="설정 항목을 확인하고 수정합니다." action={<button className="btn primary" onClick={() => begin()}>항목 추가</button>} />
    <div className="work-settings-grid">{records.map(record => <section className="card work-setting-card" key={record.id}><div className="work-title"><h2>{record.values[fields[0]] || module.title}</h2><button className="btn secondary" onClick={() => begin(record)}>수정</button></div><dl>{fields.slice(1, 6).map(field => <div key={field}><dt>{field}</dt><dd>{record.values[field] || '—'}</dd></div>)}</dl></section>)}</div>
    {active !== null && <div className="modal-backdrop" onClick={() => setActive(null)}><form className="modal work-modal" role="dialog" aria-modal="true" aria-label={`${module.title} 설정`} onClick={event => event.stopPropagation()} onSubmit={save}><div className="modal-title"><h2>{active === 'new' ? '설정 추가' : '설정 수정'}</h2><button type="button" className="icon-button" onClick={() => setActive(null)}>×</button></div><div className="work-form">{fields.map(field => <label key={field}>{field}{field.includes('과정') ? <select value={values[field] ?? ''} onChange={event => setValues({ ...values, [field]: event.target.value })}><option value="">선택</option>{names.map(name => <option key={name}>{name}</option>)}</select> : field.includes('목적') || field.includes('항목') ? <textarea value={values[field] ?? ''} onChange={event => setValues({ ...values, [field]: event.target.value })} /> : <input value={values[field] ?? ''} onChange={event => setValues({ ...values, [field]: event.target.value })} />}</label>)}</div>{error && <p className="work-error" role="alert">{error}</p>}<div className="modal-actions"><button type="button" className="btn secondary" onClick={() => setActive(null)}>취소</button><button className="btn primary" type="submit">저장</button></div></form></div>}
  </div>;
}
