import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { WorkspaceShell } from '@/components/common/WorkspaceShell';

export const metadata: Metadata = {
  title: 'DaewooHRD | 인트라넷',
  description: 'DaewooHRD 직업훈련기관 관리자 인트라넷',
};

export default function IntranetLayout({ children }: { children: ReactNode }) {
  return <WorkspaceShell area="intranet">{children}</WorkspaceShell>;
}
