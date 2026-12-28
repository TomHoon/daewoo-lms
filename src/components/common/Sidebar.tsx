'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ChevronDown, ExternalLink, GraduationCap, HelpCircle, X } from 'lucide-react';
import { intranetMenu } from '@/config/intranetMenu';
import { studentMenu } from '@/config/studentMenu';
import type { MenuItem } from '@/types/menu';
import type { Area } from '@/types/workspace';

export function Sidebar({ area, open, close, openModal }: { area: Area; open: boolean; close: () => void; openModal: (modal: { title: string; description: string }) => void }) {
  const pathname = usePathname();
  const sections = area === 'intranet' ? intranetMenu : studentMenu;
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const placeholder = (title: string) => {
    close();
    openModal({ title, description: '해당 메뉴의 상세 화면은 추후 연결할 수 있습니다.' });
  };
  const hasActiveChild = (item: MenuItem): boolean => item.children?.some(child => child.href === pathname || hasActiveChild(child)) ?? false;

  function renderItem(item: MenuItem, depth = 0) {
    const Icon = item.icon;
    const active = item.href === pathname;
    const parentActive = hasActiveChild(item);
    const isOpen = parentActive || !!expanded[item.id];
    const className = 'nav-item ' + (active ? 'active ' : '') + (parentActive ? 'parent-active ' : '') + (depth ? 'sub-item' : '');
    if (item.children?.length) return <div className="nav-tree" key={item.id}>
      <button className={className} type="button" aria-expanded={isOpen} onClick={() => setExpanded(current => ({ ...current, [item.id]: !isOpen }))}>
        <Icon size={18} /><span>{item.label}</span><ChevronDown size={16} className={'nav-chevron ' + (isOpen ? 'rotated' : '')} />
      </button>
      {isOpen && <div className="nav-children">{item.children.map(child => renderItem(child, depth + 1))}</div>}
    </div>;
    return item.href
      ? <Link className={className} href={item.href} key={item.id} onClick={close} aria-current={active ? 'page' : undefined}><Icon size={depth ? 12 : 19} /><span>{item.label}</span>{active && <div className="active-mark" />}</Link>
      : <button className={className} type="button" key={item.id} onClick={() => placeholder(item.label)}><Icon size={18} /><span>{item.label}</span></button>;
  }

  return <aside className={'sidebar ' + (open ? 'open' : '')}>
    <div className="brand"><div className="brand-icon"><GraduationCap size={25} strokeWidth={2.4} /></div><div><strong>DaewooHRD</strong><small>{area === 'intranet' ? 'INTRANET' : 'STUDENT'}</small></div><button className="mobile-close icon-button" aria-label="메뉴 닫기" onClick={close}><X size={20} /></button></div>
    <nav className="nav-scroll" aria-label={area === 'intranet' ? '인트라넷 메뉴' : '학생관리 메뉴'}>
      {sections.map((section, index) => <div className={section.label ? 'nav-group' : 'nav-section'} key={section.label ?? `main-${index}`}>
        {section.label && <div className="nav-label">{section.label}</div>}
        {section.items.map(item => renderItem(item))}
      </div>)}
    </nav>
    <div className="sidebar-bottom"><button className="nav-item support" onClick={() => placeholder('동영상 매뉴얼')}><HelpCircle size={18} /><span>동영상 매뉴얼</span><ExternalLink size={14} /></button><div className="version"><span className="status-dot" /> V2026.0</div></div>
  </aside>;
}
