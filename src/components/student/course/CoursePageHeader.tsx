import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import './management.css';

export function CoursePageHeader({ title, description, action, section = '과정관리' }: { title: string; description: string; action?: React.ReactNode; section?: string }) {
  return <><nav className="course-breadcrumb" aria-label="현재 위치"><Link href="/student">학생관리</Link><ChevronRight size={15} /><span>{section}</span><ChevronRight size={15} /><strong>{title}</strong></nav>
    <div className="course-page-heading"><div><p>COURSE MANAGEMENT</p><h1>{title}</h1><span>{description}</span></div>{action}</div></>;
}
