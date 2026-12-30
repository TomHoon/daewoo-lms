import Link from 'next/link';
import type { StudentModule } from '@/config/studentModules';

export function WorkPageHeader({ module, description, action }: { module: StudentModule; description: string; action?: React.ReactNode }) {
  return <><nav className="course-breadcrumb"><Link href="/student">학생관리</Link><span>›</span><span>{module.section}</span><span>›</span><strong>{module.title}</strong></nav><div className="work-heading"><div><p>STUDENT MANAGEMENT</p><h1>{module.title}</h1><span>{description}</span></div>{action}</div></>;
}
