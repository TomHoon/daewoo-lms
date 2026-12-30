'use client';

import { useEffect, useMemo, useState } from 'react';
import { Download, Paperclip, Plus, Search, X } from 'lucide-react';
import type { IntranetModule } from '@/config/intranetModules';
import { useWorkspace } from '@/hooks/useWorkspace';
import { readIntranet, writeIntranet, type IntranetRecord } from '@/services/intranetService';
import { RichTextEditor } from '@/components/common/RichTextEditor';
import { sanitizeCourseHtml } from '@/lib/sanitizeCourseHtml';
import { ModuleHeader } from './ModuleHeader';
import './intranet.css';

export function IntranetBoardPage({ module }: { module: IntranetModule }) {
  const { showToast } = useWorkspace();
  const [records, setRecords] = useState<IntranetRecord[]>([]);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<IntranetRecord | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [title, setTitle] = useState(''); const [body, setBody] = useState(''); const [pinned, setPinned] = useState(false); const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  useEffect(() => setRecords(readIntranet(module)), [module]);
  const visible = useMemo(() => records.filter(record => !query || [record.values['제목'], record.values['내용']].some(value => value?.toLowerCase().includes(query.toLowerCase()))).sort((a, b) => Number(b.values['고정'] === '예') - Number(a.values['고정'] === '예')), [records, query]);
  const persist = (next: IntranetRecord[]) => { writeIntranet(module, next); setRecords(next); };
  const open = (record?: IntranetRecord) => { setEditing(record?.id ?? null); setTitle(record?.values['제목'] ?? ''); setBody(record?.values['내용'] ?? ''); setPinned(record?.values['고정'] === '예'); setFileName(record?.values['첨부파일'] ?? ''); setError(''); setFormOpen(true); };
  const save = (event: React.FormEvent) => { event.preventDefault(); if (!title.trim()) { setError('제목을 입력해 주세요.'); return; } const row: IntranetRecord = { id: editing ?? crypto.randomUUID(), createdAt: new Date().toISOString().slice(0, 10), values: { 제목: title, 내용: body, 작성자: '가상 관리자', 등록일: new Date().toISOString().slice(0, 10), 조회: '0', 고정: pinned ? '예' : '아니오', 첨부파일: fileName } }; persist(editing ? records.map(item => item.id === editing ? row : item) : [row, ...records]); setFormOpen(false); setSelected(null); showToast('Mock 게시글을 저장했습니다.'); };
  const remove = (record: IntranetRecord) => { if (!window.confirm('게시글을 삭제할까요?')) return; persist(records.filter(item => item.id !== record.id)); setSelected(null); showToast('삭제했습니다.'); };
  return <div className="intra-page"><ModuleHeader module={module} description="공지와 자료를 확인하고 관리합니다." action={<button className="btn primary" onClick={() => open()}><Plus size={16} /> 글쓰기</button>} /><div className="intra-board-tools"><label><Search size={16} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="제목 또는 내용 검색" /></label><span>{visible.length.toLocaleString()}개 게시글</span></div><div className="intra-board-list">{visible.map(record => <button className="intra-board-row" key={record.id} onClick={() => setSelected(record)}><div><span className="intra-board-title">{record.values['고정'] === '예' && <em>공지</em>}{record.values['제목'] || '제목 없음'}{record.values['첨부파일'] && <Paperclip size={14} />}</span><small>{record.values['내용']?.replace(/<[^>]*>/g, '').slice(0, 100) || '내용 없음'}</small></div><span className="intra-board-meta">{record.values['작성자'] || '가상 관리자'}<br />{record.values['등록일'] || record.createdAt}</span></button>)}{visible.length === 0 && <div className="intra-empty">검색 결과가 없습니다.</div>}</div>
    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><article className="modal intra-detail" role="dialog" aria-modal="true" aria-label="게시글 상세" onClick={event => event.stopPropagation()}><div className="intra-detail-top"><span>{module.title}</span><button className="icon-button" aria-label="닫기" onClick={() => setSelected(null)}><X size={20} /></button></div><h2>{selected.values['제목']}</h2><p>{selected.values['작성자']} · {selected.values['등록일'] || selected.createdAt}</p><div className="intra-detail-body" dangerouslySetInnerHTML={{ __html: sanitizeCourseHtml(selected.values['내용'] || '') }} />{selected.values['첨부파일'] && <div className="intra-attachment"><Paperclip size={16} />{selected.values['첨부파일']}<span>Mock 파일명</span></div>}<div className="modal-actions"><button className="btn secondary" onClick={() => open(selected)}>수정</button><button className="btn secondary" onClick={() => remove(selected)}>삭제</button><button className="btn primary" onClick={() => setSelected(null)}>닫기</button></div></article></div>}
    {formOpen && <div className="modal-backdrop" onClick={() => setFormOpen(false)}><form className="modal intra-compose" role="dialog" aria-modal="true" aria-label="게시글 작성" onClick={event => event.stopPropagation()} onSubmit={save}><div className="modal-title"><h2>{editing ? '게시글 수정' : '새 게시글'}</h2><button type="button" className="icon-button" aria-label="닫기" onClick={() => setFormOpen(false)}><X size={20} /></button></div><label>제목<input value={title} onChange={event => setTitle(event.target.value)} /></label>{error && <p className="intra-error" role="alert">{error}</p>}<label className="intra-pin"><input type="checkbox" checked={pinned} onChange={event => setPinned(event.target.checked)} /> 중요 공지로 고정</label><RichTextEditor label="게시글 내용" value={body} onChange={setBody} /><label className="intra-file"><Download size={15} /> 첨부파일<input type="file" onChange={event => setFileName(event.target.files?.[0]?.name ?? '')} /></label><div className="modal-actions"><button type="button" className="btn secondary" onClick={() => setFormOpen(false)}>취소</button><button className="btn primary" type="submit">저장</button></div></form></div>}
  </div>;
}
