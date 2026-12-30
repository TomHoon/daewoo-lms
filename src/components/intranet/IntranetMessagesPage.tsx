'use client';

import { useEffect, useState } from 'react';
import { MessageSquareText, Plus, Search } from 'lucide-react';
import type { IntranetModule } from '@/config/intranetModules';
import { useWorkspace } from '@/hooks/useWorkspace';
import { ModuleHeader } from './ModuleHeader';
import './intranet.css';

interface MockMessage { id: string; recipient: string; content: string; createdAt: string }
const key = 'lms-intranet-sms-simulation-v1';
export function IntranetMessagesPage({ module }: { module: IntranetModule }) {
  const { showToast } = useWorkspace();
  const [rows, setRows] = useState<MockMessage[]>([]); const [query, setQuery] = useState(''); const [open, setOpen] = useState(false); const [recipient, setRecipient] = useState(''); const [content, setContent] = useState(''); const [error, setError] = useState('');
  useEffect(() => { try { setRows(JSON.parse(localStorage.getItem(key) || '[]')); } catch { setRows([]); } }, []);
  const filtered = rows.filter(row => `${row.recipient} ${row.content}`.toLowerCase().includes(query.toLowerCase()));
  const save = (event: React.FormEvent) => { event.preventDefault(); if (!recipient.trim() || !content.trim()) { setError('수신대상과 내용을 입력해 주세요.'); return; } const next = [{ id: crypto.randomUUID(), recipient, content, createdAt: new Date().toISOString().slice(0, 16).replace('T', ' ') }, ...rows]; localStorage.setItem(key, JSON.stringify(next)); setRows(next); setOpen(false); setRecipient(''); setContent(''); setError(''); showToast('Mock 발송 기록을 만들었습니다. 실제 문자는 발송되지 않았습니다.'); };
  return <div className="intra-page"><ModuleHeader module={module} description="실제 발송 없이 Mock 발송 기록을 확인합니다." action={<button className="btn primary" onClick={() => setOpen(true)}><Plus size={15} /> Mock 발송</button>} /><div className="intra-list-tools"><label><Search size={16} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="수신대상 또는 내용 검색" /></label><span>{filtered.length}건</span></div><div className="intra-message-list">{filtered.map(row => <article key={row.id}><div className="intra-message-icon"><MessageSquareText size={20} /></div><div><strong>{row.recipient}</strong><p>{row.content}</p><small>{row.createdAt} · Mock 기록</small></div></article>)}{filtered.length === 0 && <div className="intra-empty">Mock 발송 기록이 없습니다.</div>}</div>{open && <div className="modal-backdrop" onClick={() => setOpen(false)}><form className="modal" role="dialog" aria-modal="true" aria-label="Mock 문자 작성" onClick={event => event.stopPropagation()} onSubmit={save}><div className="modal-title"><h2>Mock 문자 작성</h2><button type="button" className="icon-button" onClick={() => setOpen(false)}>×</button></div><p>실제 문자 발송은 수행하지 않습니다.</p><label className="intra-message-field">수신대상<input value={recipient} onChange={event => setRecipient(event.target.value)} placeholder="가상 수신대상" /></label><label className="intra-message-field">내용<textarea value={content} onChange={event => setContent(event.target.value)} rows={4} /></label>{error && <p className="intra-error" role="alert">{error}</p>}<div className="modal-actions"><button className="btn secondary" type="button" onClick={() => setOpen(false)}>취소</button><button className="btn primary" type="submit">Mock 기록 저장</button></div></form></div>}</div>;
}
