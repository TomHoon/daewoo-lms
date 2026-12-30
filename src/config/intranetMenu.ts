import { Building2, Circle, ClipboardList, Ellipsis, Globe, Images, LayoutDashboard, MessagesSquare, Palette, PanelsTopLeft, ScrollText, Settings, Users } from 'lucide-react';
import type { MenuSection } from '@/types/menu';
import { intranetModules } from './intranetModules';

const groups = [
  { label: '게시판', icon: MessagesSquare }, { label: '환경설정', icon: Settings },
  { label: '회원관리', icon: Users }, { label: '디자인관리', icon: Palette },
  { label: '연혁/시설', icon: Building2 }, { label: '게시판관리', icon: ClipboardList },
  { label: '배너관리', icon: Images }, { label: '팝업관리', icon: PanelsTopLeft },
  { label: '기타관리', icon: Ellipsis },
  { label: '로그관리', icon: ScrollText },
];

export const intranetMenu: MenuSection[] = [
  { items: [{ id: 'dashboard', label: '대시보드', icon: LayoutDashboard, href: '/intranet' }] },
  { label: '업무 메뉴', items: groups.map(group => ({
    id: `intranet-${group.label}`, label: group.label, icon: group.icon,
    children: intranetModules.filter(item => item.group === group.label).map(item => ({ id: `intranet-${item.slug}`, label: item.title, icon: Circle, href: `/intranet/work/${item.slug}` })),
  })) },
  { label: '시스템 이동', items: [{ id: 'student-shortcut', label: '학생관리', icon: Globe, href: '/student' }] },
];
