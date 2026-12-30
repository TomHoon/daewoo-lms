import { BookOpen, Briefcase, Circle, ClipboardList, GraduationCap, LayoutDashboard, MessagesSquare, Settings, UserPlus, Users } from 'lucide-react';
import type { MenuSection } from '@/types/menu';
import { studentModules } from './studentModules';

export const studentMenu: MenuSection[] = [
  { items: [{ id: 'dashboard', label: '대시보드', icon: LayoutDashboard, href: '/student' }] },
  { label: '학생관리', items: [
    { id: 'board', label: '게시판', icon: MessagesSquare, children: studentModules.filter(item => item.section === '게시판').map(item => ({ id: item.slug, label: item.title, icon: Circle, href: `/student/work/${item.slug}` })) },
    { id: 'settings', label: '환경설정', icon: Settings, children: studentModules.filter(item => item.section === '환경설정').map(item => ({ id: item.slug, label: item.title, icon: Circle, href: `/student/work/${item.slug}` })) },
    { id: 'courses', label: '과정관리', icon: BookOpen, children: [
      { id: 'course-list', label: '과정목록', icon: Circle, href: '/student/course/list' },
      { id: 'course-register', label: '과정등록', icon: Circle, href: '/student/course/register' },
      { id: 'training-field', label: '훈련분야설정', icon: Circle, href: '/student/course/training-field' },
    ] },
    { id: 'admissions', label: '입학관리', icon: UserPlus, children: [
      { id: 'admission-overview', label: '입학접수현황', icon: Circle, href: '/student/admission/overview' },
      { id: 'admission-year', label: '연도별 모집현황', icon: Circle, href: '/student/admission/year' },
      { id: 'admission-search', label: '접수자 검색', icon: Circle, href: '/student/admission/search' },
      { id: 'admission-company', label: '접수자 기업검색', icon: Circle, href: '/student/admission/company-search' },
      { id: 'admission-category', label: '분류별통계', icon: Circle, href: '/student/admission/category-stat' },
      { id: 'admission-daily', label: '일별접수통계', icon: Circle, href: '/student/admission/daily-stat' },
    ] },
    { id: 'education', label: '교육관리', icon: GraduationCap, children: [
      { id: 'education-in-progress', label: '진행중인과정', icon: Circle, href: '/student/education/in-progress' },
      { id: 'education-completed', label: '종료과정', icon: Circle, href: '/student/education/completed' },
      { id: 'education-management-completed', label: '관리종료과정', icon: Circle, href: '/student/education/management-completed' },
      ...studentModules.filter(item => item.section === '교육관리').map(item => ({ id: item.slug, label: item.title, icon: Circle, href: `/student/work/${item.slug}` })),
    ] },
    { id: 'employment', label: '취업관리', icon: Briefcase, children: studentModules.filter(item => item.section === '취업관리').map(item => ({ id: item.slug, label: item.title, icon: Circle, href: `/student/work/${item.slug}` })) },
    { id: 'personal', label: '개인업무', icon: Users, children: studentModules.filter(item => item.section === '개인업무').map(item => ({ id: item.slug, label: item.title, icon: Circle, href: `/student/work/${item.slug}` })) },
    { id: 'administration', label: '행정업무', icon: ClipboardList, children: studentModules.filter(item => item.section === '행정업무').map(item => ({ id: item.slug, label: item.title, icon: Circle, href: `/student/work/${item.slug}` })) },
    { id: 'management', label: '관리업무', icon: Settings, children: studentModules.filter(item => item.section === '관리업무').map(item => ({ id: item.slug, label: item.title, icon: Circle, href: `/student/work/${item.slug}` })) },
    { id: 'operations', label: '운영대장', icon: ClipboardList, children: studentModules.filter(item => item.section === '운영대장').map(item => ({ id: item.slug, label: item.title, icon: Circle, href: `/student/work/${item.slug}` })) },
  ] },
];
