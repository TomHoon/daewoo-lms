'use client';

import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { teacherOptions } from '@/mocks/courseMock';

export function TeacherSelectModal({ selected, onChange, onClose }: { selected: string[]; onChange: (ids: string[]) => void; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const filtered = teacherOptions.filter(teacher => teacher.name.includes(query.trim()));
  function toggle(id: string) {
    if (selected.includes(id)) { onChange(selected.filter(value => value !== id)); setError(''); return; }
    if (selected.length >= 10) { setError('교사는 최대 10명까지 선택할 수 있습니다.'); return; }
    onChange([...selected, id]); setError('');
  }
  return <div className="modal-backdrop" onClick={onClose}><section className="modal teacher-modal" role="dialog" aria-modal="true" aria-label="교사 선택" onClick={event => event.stopPropagation()}>
    <div className="modal-title"><h2>교사 선택</h2><button className="icon-button" type="button" aria-label="닫기" onClick={onClose}><X size={22} /></button></div>
    <p>최대 10명까지 선택할 수 있습니다. 현재 {selected.length}명 선택</p>
    <label className="teacher-search"><Search size={18} /><input autoFocus value={query} onChange={event => setQuery(event.target.value)} placeholder="교사 이름 검색" aria-label="교사 이름 검색" /></label>
    <div className="teacher-list">{filtered.map(teacher => <label key={teacher.id}><input type="checkbox" checked={selected.includes(teacher.id)} onChange={() => toggle(teacher.id)} /><span>{teacher.name}</span></label>)}{!filtered.length && <p>검색 결과가 없습니다.</p>}</div>
    {error && <p className="course-error" role="alert">{error}</p>}
    <div className="modal-actions"><button className="btn primary" type="button" onClick={onClose}>선택 완료</button></div>
  </section></div>;
}
