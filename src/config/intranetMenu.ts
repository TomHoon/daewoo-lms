import { Building2, ClipboardList, Ellipsis, Globe, Images, LayoutDashboard, MessagesSquare, Palette, PanelsTopLeft, ScrollText, Settings, Users } from 'lucide-react';
import type { MenuSection } from '@/types/menu';

export const intranetMenu: MenuSection[] = [
  { items: [{ id: 'dashboard', label: '대시보드', icon: LayoutDashboard, href: '/intranet' }] },
  { label: '업무 관리', items: [
    { id: 'homepage', label: '홈페이지', icon: Globe },
    { id: 'board', label: '게시판', icon: MessagesSquare },
    { id: 'settings', label: '환경설정', icon: Settings },
    { id: 'members', label: '회원관리', icon: Users },
  ] },
  { label: '사이트 운영', items: [
    { id: 'design', label: '디자인관리', icon: Palette },
    { id: 'history', label: '연혁/시설', icon: Building2 },
    { id: 'board-management', label: '게시판관리', icon: ClipboardList },
    { id: 'banner', label: '배너관리', icon: Images },
    { id: 'popup', label: '팝업관리', icon: PanelsTopLeft },
  ] },
  { label: '시스템', items: [
    { id: 'other', label: '기타관리', icon: Ellipsis },
    { id: 'logs', label: '로그관리', icon: ScrollText },
  ] },
];
