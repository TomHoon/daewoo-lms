'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, FolderOpen, Megaphone, Users } from 'lucide-react';
import { intranetModule } from '@/config/intranetModules';
import { readIntranet, type IntranetRecord } from '@/services/intranetService';
import { Overview } from './Overview';
import { Welcome } from './Welcome';
import './intranet.css';

export function IntranetDashboard() {
  const [notices, setNotices] = useState<IntranetRecord[]>([]);
  const [files, setFiles] = useState<IntranetRecord[]>([]);
  const [members, setMembers] = useState(0);
  useEffect(() => {
    const noticeModule = intranetModule('board-notice'); const fileModule = intranetModule('board-files'); const memberModule = intranetModule('member');
    if (noticeModule) setNotices(readIntranet(noticeModule).slice(0, 4));
    if (fileModule) setFiles(readIntranet(fileModule).slice(0, 4));
    if (memberModule) setMembers(readIntranet(memberModule).filter(item => item.status !== '탈퇴').length);
  }, []);
  const widgets = [
    { title: '공지사항', icon: Megaphone, path: '/intranet/work/board-notice', rows: notices, color: 'orange' },
    { title: '자료실', icon: FolderOpen, path: '/intranet/work/board-files', rows: files, color: 'teal' },
  ];
  return <><Welcome /><section className="intra-dashboard-kpis"><Link href="/intranet/work/board-notice"><span>공지사항</span><strong>{notices.length}</strong><small>최근 게시글 확인 <ArrowUpRight size={13} /></small></Link><Link href="/intranet/work/board-files"><span>자료실</span><strong>{files.length}</strong><small>업무 자료 확인 <ArrowUpRight size={13} /></small></Link><Link href="/intranet/work/member"><span>활성 회원</span><strong>{members}</strong><small>회원 목록 보기 <Users size={13} /></small></Link></section><Overview /><section className="board-grid">{widgets.map(widget => <article className="card board-card" key={widget.title}><div className="card-heading"><div className={`heading-icon ${widget.color}`}><widget.icon size={21} /></div><div><h2>{widget.title}</h2><p>최근 등록된 항목</p></div><Link className="more" href={widget.path}>전체보기 <ArrowUpRight size={15} /></Link></div><div className="intra-dashboard-posts">{widget.rows.map(row => <Link href={widget.path} key={row.id}><strong>{row.values['제목'] || '제목 없음'}</strong><span>{row.values['등록일'] || row.createdAt}</span></Link>)}</div></article>)}</section></>;
}
