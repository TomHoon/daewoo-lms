import { BookOpen, Briefcase, Circle, ClipboardList, GraduationCap, LayoutDashboard, MessagesSquare, Settings, UserPlus, Users } from 'lucide-react';
import type { MenuSection } from '@/types/menu';

export const studentMenu: MenuSection[] = [
  { items: [{ id: 'dashboard', label: '대시보드', icon: LayoutDashboard, href: '/student' }] },
  { label: '학생관리', items: [
    { id: 'board', label: '게시판', icon: MessagesSquare },
    { id: 'settings', label: '환경설정', icon: Settings },
    { id: 'courses', label: '과정관리', icon: BookOpen, children: [
      { id: 'course-list', label: '과정목록', icon: Circle, href: '/student/course/list' },
      { id: 'course-register', label: '과정등록', icon: Circle, href: '/student/course/register' },
      { id: 'training-field', label: '훈련분야설정', icon: Circle, href: '/student/course/training-field' },
    ] },
    { id: 'admissions', label: '입학관리', icon: UserPlus },
    { id: 'education', label: '교육관리', icon: GraduationCap, children: [
      { id: 'education-in-progress', label: '진행중인과정', icon: Circle, href: '/student/education/in-progress' },
      { id: 'education-completed', label: '종료과정', icon: Circle, href: '/student/education/completed' },
      { id: 'education-management-completed', label: '관리종료과정', icon: Circle, href: '/student/education/management-completed' },
    ] },
    { id: 'employment', label: '취업관리', icon: Briefcase },
    { id: 'personal', label: '개인업무', icon: Users },
    { id: 'administration', label: '행정업무', icon: ClipboardList },
    { id: 'management', label: '관리업무', icon: Settings },
    { id: 'operations', label: '운영대장', icon: ClipboardList },
  ] },
];
