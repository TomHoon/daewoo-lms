'use client';

import { ChevronRight, ClipboardList, FolderOpen, Megaphone } from 'lucide-react';
import { useWorkspace } from '@/hooks/useWorkspace';
import { Overview } from './Overview';
import { Welcome } from './Welcome';

export function IntranetDashboard() {
  const { openModal } = useWorkspace();
  const showList = (title: string) => openModal({ title, description: '등록된 글이 없습니다.', kind: 'list' });

  return <>
    <Welcome />
    <Overview />
    <section className="board-grid">
      <article className="card board-card"><div className="card-heading"><div className="heading-icon orange"><Megaphone size={21} /></div><div><h2>공지사항</h2><p>인트라넷 주요 안내</p></div><button className="more" onClick={() => showList('공지사항')}>전체보기 <ChevronRight size={15} /></button></div><div className="empty"><div className="empty-icon"><ClipboardList size={32} strokeWidth={1.4} /></div><strong>등록된 공지사항이 없습니다</strong><span>새 공지사항이 등록되면 이곳에서 확인할 수 있습니다.</span></div></article>
      <article className="card board-card"><div className="card-heading"><div className="heading-icon teal"><FolderOpen size={22} /></div><div><h2>자료실</h2><p>업무 관련 자료 및 문서</p></div><button className="more" onClick={() => showList('자료실')}>전체보기 <ChevronRight size={15} /></button></div><div className="empty"><div className="empty-icon"><FolderOpen size={32} strokeWidth={1.4} /></div><strong>등록된 자료가 없습니다</strong><span>새 자료가 등록되면 이곳에서 확인할 수 있습니다.</span></div></article>
    </section>
  </>;
}
