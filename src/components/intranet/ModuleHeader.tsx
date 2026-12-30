import Link from 'next/link';
import type { ReactNode } from 'react';
import type { IntranetModule } from '@/config/intranetModules';

export function ModuleHeader({ module, description, action }: { module: IntranetModule; description: string; action?: ReactNode }) {
  return <><nav className="intra-crumb"><Link href="/intranet">인트라넷</Link><span>›</span><span>{module.group}</span><span>›</span><strong>{module.title}</strong></nav><header className="intra-heading"><div><p>{module.group.toUpperCase()}</p><h1>{module.title}</h1><span>{description}</span></div>{action}</header></>;
}
