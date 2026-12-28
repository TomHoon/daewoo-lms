'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { useCourseCatalog } from '@/hooks/useCourseCatalog';
import { useWorkspace } from '@/hooks/useWorkspace';
import type { TrainingField, TrainingProgram } from '@/types/courseCatalog';
import { CoursePageHeader } from './CoursePageHeader';

export function TrainingFieldSettings() {
  const { catalog, updateCatalog } = useCourseCatalog();
  const { showToast } = useWorkspace();
  const [fields, setFields] = useState<TrainingField[]>(catalog.fields);
  const [programs, setPrograms] = useState<TrainingProgram[]>(catalog.programs);
  const [newField, setNewField] = useState({ name: '', sortOrder: '', incumbent: false, hidden: false });
  const [newProgram, setNewProgram] = useState({ name: '', occupationId: '', hidden: false });
  const [fieldSelection, setFieldSelection] = useState<string[]>([]);
  const [programSelection, setProgramSelection] = useState<string[]>([]);
  const [deleteKind, setDeleteKind] = useState<'field' | 'program' | null>(null);
  const [error, setError] = useState('');
  useEffect(() => { setFields(catalog.fields); setPrograms(catalog.programs); }, [catalog.fields, catalog.programs]);
  function toggle(ids: string[], id: string, set: (value: string[]) => void) { set(ids.includes(id) ? ids.filter(value => value !== id) : [...ids, id]); }
  function addField(event: React.FormEvent) {
    event.preventDefault();
    if (!newField.name.trim()) { setError('훈련직종분류명을 입력해 주세요.'); return; }
    const name = newField.name.trim();
    if (catalog.fields.some(item => item.name === name)) { setError('같은 이름의 훈련직종이 있습니다.'); return; }
    updateCatalog(current => ({ ...current, fields: [...current.fields, { id: crypto.randomUUID(), name, sortOrder: Number(newField.sortOrder) || current.fields.length + 1, incumbent: newField.incumbent, hidden: newField.hidden }] }));
    setNewField({ name: '', sortOrder: '', incumbent: false, hidden: false }); setError(''); showToast('훈련직종을 추가했습니다.');
  }
  function addProgram(event: React.FormEvent) {
    event.preventDefault();
    if (!newProgram.name.trim() || !newProgram.occupationId) { setError('교육과정분류명과 훈련직종을 입력해 주세요.'); return; }
    const name = newProgram.name.trim();
    if (catalog.programs.some(item => item.name === name && item.occupationId === newProgram.occupationId)) { setError('같은 훈련직종에 동일한 교육과정이 있습니다.'); return; }
    updateCatalog(current => ({ ...current, programs: [...current.programs, { id: crypto.randomUUID(), name, occupationId: newProgram.occupationId, hidden: newProgram.hidden }] }));
    setNewProgram({ name: '', occupationId: '', hidden: false }); setError(''); showToast('교육과정을 추가했습니다.');
  }
  function saveSelected(kind: 'field' | 'program') {
    if (kind === 'field') {
      if (fields.some(item => fieldSelection.includes(item.id) && !item.name.trim())) { setError('선택한 훈련직종의 이름을 입력해 주세요.'); return; }
      updateCatalog(current => ({ ...current, fields: current.fields.map(item => fieldSelection.includes(item.id) ? fields.find(draft => draft.id === item.id) ?? item : item) }));
    } else {
      if (programs.some(item => programSelection.includes(item.id) && (!item.name.trim() || !item.occupationId))) { setError('선택한 교육과정의 이름과 훈련직종을 입력해 주세요.'); return; }
      updateCatalog(current => ({ ...current,
        programs: current.programs.map(item => programSelection.includes(item.id) ? programs.find(draft => draft.id === item.id) ?? item : item),
        courses: current.courses.map(course => { const moved = programs.find(item => item.id === course.programId && programSelection.includes(item.id)); return moved ? { ...course, occupationId: moved.occupationId } : course; }),
      }));
    }
    setError(''); showToast('선택한 항목을 수정했습니다.');
  }
  function deleteSelected() {
    if (deleteKind === 'field') {
      const blocked = fieldSelection.some(id => catalog.programs.some(item => item.occupationId === id) || catalog.courses.some(item => item.occupationId === id));
      if (blocked) { setError('교육과정이나 등록된 과정이 연결된 훈련직종은 삭제할 수 없습니다.'); setDeleteKind(null); return; }
      updateCatalog(current => ({ ...current, fields: current.fields.filter(item => !fieldSelection.includes(item.id)) })); setFieldSelection([]);
    } else if (deleteKind === 'program') {
      const blocked = programSelection.some(id => catalog.courses.some(item => item.programId === id));
      if (blocked) { setError('등록된 과정이 연결된 교육과정은 삭제할 수 없습니다.'); setDeleteKind(null); return; }
      updateCatalog(current => ({ ...current, programs: current.programs.filter(item => !programSelection.includes(item.id)) })); setProgramSelection([]);
    }
    setError(''); setDeleteKind(null); showToast('선택한 항목을 삭제했습니다.');
  }
  const fieldCount = (id: string) => catalog.courses.filter(item => item.occupationId === id).length;
  const programCount = (id: string) => catalog.courses.filter(item => item.programId === id).length;
  return <div className="management-page">
    <CoursePageHeader title="훈련분야설정" description="훈련직종과 교육과정 분류를 관리합니다. 변경된 분류는 과정등록과 과정목록에 반영됩니다." />
    {error && <p className="management-error" role="alert">{error}</p>}
    <div className="management-columns">
      <section className="card management-card"><div className="management-card-title"><h2>훈련직종</h2><span>{catalog.fields.length}개 분류</span></div>
        <form className="management-add-form" onSubmit={addField}><label>출력순서<input type="number" min="0" value={newField.sortOrder} onChange={event => setNewField({ ...newField, sortOrder: event.target.value })} placeholder="자동" /></label><label>훈련직종분류명<input value={newField.name} onChange={event => setNewField({ ...newField, name: event.target.value })} placeholder="분류명 입력" /></label><div className="management-options"><label><input type="checkbox" checked={newField.incumbent} onChange={event => setNewField({ ...newField, incumbent: event.target.checked })} /> 재직자</label><label><input type="checkbox" checked={newField.hidden} onChange={event => setNewField({ ...newField, hidden: event.target.checked })} /> 숨김</label></div><button className="btn primary" type="submit"><Plus size={15} /> 추가</button></form>
        <div className="management-table-wrap"><table className="management-table settings-table"><thead><tr><th><input type="checkbox" aria-label="훈련직종 전체 선택" checked={fields.length > 0 && fields.every(item => fieldSelection.includes(item.id))} onChange={event => setFieldSelection(event.target.checked ? fields.map(item => item.id) : [])} /></th><th>순서</th><th>훈련직종분류명</th><th>재직자</th><th>숨김</th><th>등록과정</th></tr></thead><tbody>{[...fields].sort((a, b) => a.sortOrder - b.sortOrder).map(field => <tr key={field.id}><td><input type="checkbox" checked={fieldSelection.includes(field.id)} aria-label={`${field.name} 선택`} onChange={() => toggle(fieldSelection, field.id, setFieldSelection)} /></td><td data-label="순서"><input type="number" min="0" aria-label={`${field.name} 출력순서`} value={field.sortOrder} onChange={event => setFields(current => current.map(item => item.id === field.id ? { ...item, sortOrder: Math.max(0, Number(event.target.value)) } : item))} /></td><td data-label="분류명"><input aria-label="훈련직종분류명" value={field.name} onChange={event => setFields(current => current.map(item => item.id === field.id ? { ...item, name: event.target.value } : item))} /></td><td data-label="재직자"><input type="checkbox" aria-label={`${field.name} 재직자`} checked={field.incumbent} onChange={event => setFields(current => current.map(item => item.id === field.id ? { ...item, incumbent: event.target.checked } : item))} /></td><td data-label="숨김"><input type="checkbox" aria-label={`${field.name} 숨김`} checked={field.hidden} onChange={event => setFields(current => current.map(item => item.id === field.id ? { ...item, hidden: event.target.checked } : item))} /></td><td data-label="등록과정"><Link href={`/student/course/list?occupationId=${encodeURIComponent(field.id)}`}>{fieldCount(field.id)}개</Link></td></tr>)}</tbody></table></div>
        <div className="management-bulk"><span>{fieldSelection.length}개 선택</span><button className="btn secondary" disabled={!fieldSelection.length} onClick={() => saveSelected('field')}>선택 수정</button><button className="btn secondary" disabled={!fieldSelection.length} onClick={() => setDeleteKind('field')}>선택 삭제</button></div>
      </section>
      <section className="card management-card"><div className="management-card-title"><h2>교육과정</h2><span>{catalog.programs.length}개 분류</span></div>
        <form className="management-add-form" onSubmit={addProgram}><label>교육과정분류명<input value={newProgram.name} onChange={event => setNewProgram({ ...newProgram, name: event.target.value })} placeholder="분류명 입력" /></label><label>훈련직종<select value={newProgram.occupationId} onChange={event => setNewProgram({ ...newProgram, occupationId: event.target.value })}><option value="">훈련직종 선택</option>{catalog.fields.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><div className="management-options"><label><input type="checkbox" checked={newProgram.hidden} onChange={event => setNewProgram({ ...newProgram, hidden: event.target.checked })} /> 숨김</label></div><button className="btn primary" type="submit"><Plus size={15} /> 추가</button></form>
        <div className="management-table-wrap"><table className="management-table settings-table"><thead><tr><th><input type="checkbox" aria-label="교육과정 전체 선택" checked={programs.length > 0 && programs.every(item => programSelection.includes(item.id))} onChange={event => setProgramSelection(event.target.checked ? programs.map(item => item.id) : [])} /></th><th>교육과정분류명</th><th>훈련직종</th><th>숨김</th><th>등록과정</th></tr></thead><tbody>{programs.map(program => <tr key={program.id}><td><input type="checkbox" checked={programSelection.includes(program.id)} aria-label={`${program.name} 선택`} onChange={() => toggle(programSelection, program.id, setProgramSelection)} /></td><td data-label="분류명"><input aria-label="교육과정분류명" value={program.name} onChange={event => setPrograms(current => current.map(item => item.id === program.id ? { ...item, name: event.target.value } : item))} /></td><td data-label="훈련직종"><select aria-label={`${program.name} 훈련직종`} value={program.occupationId} onChange={event => setPrograms(current => current.map(item => item.id === program.id ? { ...item, occupationId: event.target.value } : item))}>{catalog.fields.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></td><td data-label="숨김"><input type="checkbox" checked={program.hidden} aria-label={`${program.name} 숨김`} onChange={event => setPrograms(current => current.map(item => item.id === program.id ? { ...item, hidden: event.target.checked } : item))} /></td><td data-label="등록과정"><Link href={`/student/course/list?programId=${encodeURIComponent(program.id)}`}>{programCount(program.id)}개</Link></td></tr>)}</tbody></table></div>
        <div className="management-bulk"><span>{programSelection.length}개 선택</span><button className="btn secondary" disabled={!programSelection.length} onClick={() => saveSelected('program')}>선택 수정</button><button className="btn secondary" disabled={!programSelection.length} onClick={() => setDeleteKind('program')}>선택 삭제</button></div>
      </section>
    </div>
    {deleteKind && <ConfirmDialog title="선택한 분류를 삭제할까요?" description="연결된 교육과정이나 등록 과정이 있는 분류는 삭제할 수 없습니다." confirmLabel="삭제" onConfirm={deleteSelected} onClose={() => setDeleteKind(null)} />}
  </div>;
}
