import { ShieldCheck } from 'lucide-react';
import type { Area } from '@/types/workspace';

export function Footer({ area }: { area: Area }) {
  return <footer><span>© DaewooHRD. All rights reserved.</span><span><ShieldCheck size={15} /> {area === 'intranet' ? '관리자 인트라넷' : '학생관리'}</span></footer>;
}
