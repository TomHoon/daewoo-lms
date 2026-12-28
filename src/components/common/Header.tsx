'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, ChevronDown, ChevronRight, LogOut, Menu } from 'lucide-react';
import type { Area } from '@/types/workspace';

export function Header({ area, openMenu, openModal }: { area: Area; openMenu: () => void; openModal: (modal: { title: string; description: string; kind?: 'list' }) => void }) {
  const [profile, setProfile] = useState(false);
  const pathname = usePathname();
  const areaName = area === 'intranet' ? '인트라넷' : '학생관리';
  const pageNames: Record<string, string> = {
    '/student/course/register': '과정등록', '/student/course/list': '과정목록', '/student/course/training-field': '훈련분야설정',
    '/student/education/in-progress': '진행중인과정', '/student/education/completed': '종료과정',
    '/student/education/management-completed': '관리종료과정',
  };
  const currentPage = pageNames[pathname] ?? (area === 'intranet' ? '대시보드' : '학생관리');

  return <header className="topbar">
    <div className="top-left"><button className="icon-button hamburger" aria-label="메뉴 열기" onClick={openMenu}><Menu size={24} /></button><span className="crumb">{areaName}</span><ChevronRight size={15} className="crumb-separator" /><strong>{currentPage}</strong></div>
    <div className="top-actions">
      <nav className="area-switch" aria-label="업무 영역 전환">
        <Link href="/intranet" className={area === 'intranet' ? 'selected' : ''} aria-current={area === 'intranet' ? 'page' : undefined}>인트라넷</Link>
        <Link href="/student" className={area === 'student' ? 'selected' : ''} aria-current={area === 'student' ? 'page' : undefined}>학생관리</Link>
      </nav>
      <button className="icon-button bell" aria-label="알림" onClick={() => openModal({ title: '알림', description: '등록된 글이 없습니다.', kind: 'list' })}><Bell size={21} /></button><div className="vertical-line" /><div className="profile-wrap"><button className="profile" onClick={() => setProfile(!profile)} aria-expanded={profile}><div className="avatar">관</div><div className="profile-text"><strong>관리자</strong><small>슈퍼관리자</small></div><ChevronDown size={16} /></button>{profile && <div className="profile-menu"><span>우리 레퍼런스 · 관리자</span><button onClick={() => { setProfile(false); openModal({ title: '로그아웃', description: '현재는 로그인 연동이 없는 UI 미리보기입니다.' }); }}><LogOut size={16} /> 로그아웃</button></div>}</div>
    </div>
  </header>;
}
