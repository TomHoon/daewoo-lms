import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { WorkspaceShell } from '@/components/common/WorkspaceShell';

export const metadata: Metadata = {
  title: 'DaewooHRD | 학생관리',
  description: 'DaewooHRD 학생관리 업무 영역',
};

export default function StudentLayout({ children }: { children: ReactNode }) {
  return <WorkspaceShell area="student">{children}</WorkspaceShell>;
}
