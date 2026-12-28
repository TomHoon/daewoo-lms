'use client';

import { useEffect, useState } from 'react';
import { CalendarDays } from 'lucide-react';

export function Welcome() {
  const [date, setDate] = useState<Date | null>(null);
  useEffect(() => { setDate(new Date()); const timer = setInterval(() => setDate(new Date()), 60000); return () => clearInterval(timer); }, []);
  const dateLabel = date ? new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }).format(date) : '오늘 날짜';
  return <section className="welcome"><div><div className="eyebrow"><span className="status-dot" /> 인트라넷</div><h1>안녕하세요, 관리자님!</h1><p>오늘도 원활한 훈련기관 운영을 시작해 보세요.</p></div><div className="date"><CalendarDays size={18} /><span>{dateLabel}</span></div></section>;
}
