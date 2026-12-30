'use client';

import { useEffect, useState } from 'react';
import { Download, FileText, Folder, Plus, Upload, X } from 'lucide-react';
import type { IntranetModule } from '@/config/intranetModules';
import { useWorkspace } from '@/hooks/useWorkspace';
import { ModuleHeader } from './ModuleHeader';
import './intranet.css';

interface MockFile { id: string; name: string; parent: string; kind: 'folder' | 'file'; size: number; createdAt: string; data?: string }
const key = 'lms-intranet-webftp-v1';
const initial: MockFile[] = ['문서', '이미지', '공유'].map((name, index) => ({ id: `folder-${index}`, name, parent: 'root', kind: 'folder', size: 0, createdAt: '2026-01-01' }));
export function IntranetFilesPage({ module }: { module: IntranetModule }) {
  const { showToast } = useWorkspace();
  const [items, setItems] = useState<MockFile[]>([]); const [folder, setFolder] = useState('root'); const [name, setName] = useState(''); const [adding, setAdding] = useState(false); const [preview, setPreview] = useState<MockFile | null>(null);
  useEffect(() => { try { const data = JSON.parse(localStorage.getItem(key) || 'null'); setItems(Array.isArray(data) ? data : initial); } catch { setItems(initial); } }, []);
  const persist = (next: MockFile[]) => { localStorage.setItem(key, JSON.stringify(next)); setItems(next); };
  const addFolder = (event: React.FormEvent) => { event.preventDefault(); if (!name.trim()) return; persist([...items, { id: crypto.randomUUID(), name: name.trim(), parent: folder, kind: 'folder', size: 0, createdAt: new Date().toISOString().slice(0, 10) }]); setAdding(false); setName(''); showToast('Mock 폴더를 만들었습니다.'); };
  const upload = async (file?: File) => { if (!file) return; if (file.size > 900_000) { showToast('Mock 저장은 900KB 이하 파일만 지원합니다.'); return; } const data = await new Promise<string>((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = reject; reader.readAsDataURL(file); }); persist([...items, { id: crypto.randomUUID(), name: file.name, parent: folder, kind: 'file', size: file.size, createdAt: new Date().toISOString().slice(0, 10), data }]); showToast('Mock 파일을 저장했습니다.'); };
  const remove = (item: MockFile) => { if (!window.confirm(`${item.name}을(를) 삭제할까요?`)) return; persist(items.filter(row => row.id !== item.id && row.parent !== item.id)); setPreview(null); };
  const current = items.filter(item => item.parent === folder);
  return <div className="intra-page"><ModuleHeader module={module} description="브라우저 안에서 파일과 폴더를 관리하는 Mock 파일함입니다." action={<div className="intra-header-actions"><button className="btn secondary" onClick={() => setAdding(true)}><Plus size={15} /> 폴더</button><label className="btn primary intra-upload"><Upload size={15} /> 파일 업로드<input type="file" onChange={event => { void upload(event.target.files?.[0]); event.target.value = ''; }} /></label></div>} /><nav className="intra-file-breadcrumb"><button onClick={() => setFolder('root')}>전체 파일</button>{folder !== 'root' && <><span>›</span><strong>{items.find(item => item.id === folder)?.name}</strong></>}</nav><div className="intra-file-grid">{current.map(item => <article key={item.id} className="intra-file-card"><button className="intra-file-open" onClick={() => item.kind === 'folder' ? setFolder(item.id) : setPreview(item)}>{item.kind === 'folder' ? <Folder size={28} /> : <FileText size={28} />}<strong>{item.name}</strong><span>{item.kind === 'folder' ? '폴더' : `${(item.size / 1024).toFixed(1)} KB`} · {item.createdAt}</span></button><button className="intra-file-remove" onClick={() => remove(item)}>삭제</button></article>)}</div>{current.length === 0 && <div className="card intra-empty">이 폴더에 파일이 없습니다.</div>}
    {adding && <div className="modal-backdrop" onClick={() => setAdding(false)}><form className="modal" role="dialog" aria-modal="true" aria-label="폴더 추가" onClick={event => event.stopPropagation()} onSubmit={addFolder}><div className="modal-title"><h2>새 폴더</h2><button type="button" className="icon-button" onClick={() => setAdding(false)}><X size={20} /></button></div><label className="intra-file-name">폴더 이름<input value={name} onChange={event => setName(event.target.value)} autoFocus /></label><div className="modal-actions"><button type="button" className="btn secondary" onClick={() => setAdding(false)}>취소</button><button className="btn primary" type="submit">만들기</button></div></form></div>}
    {preview && <div className="modal-backdrop" onClick={() => setPreview(null)}><section className="modal intra-detail" role="dialog" aria-modal="true" aria-label="파일 미리보기" onClick={event => event.stopPropagation()}><div className="modal-title"><h2>{preview.name}</h2><button className="icon-button" onClick={() => setPreview(null)}><X size={20} /></button></div>{preview.data?.startsWith('data:image/') ? <img className="intra-file-preview" src={preview.data} alt={preview.name} /> : <p>미리보기 가능한 이미지 파일이 아닙니다.</p>}<div className="modal-actions"><a className="btn primary" href={preview.data} download={preview.name}><Download size={15} /> 다운로드</a></div></section></div>}
  </div>;
}
