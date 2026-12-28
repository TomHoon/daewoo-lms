'use client';

import { Building2, ChevronDown, Clock3, LogIn, LogOut } from 'lucide-react';
import { formatTime, useAttendance } from '@/hooks/useAttendance';
import { useWorkspace } from '@/hooks/useWorkspace';

export function AttendanceCheck() {
  const { showToast } = useWorkspace();
  const { date, current, place, setPlace, check } = useAttendance(showToast);

  return <article className="card attendance-card"><div className="card-heading"><div className="heading-icon violet"><Clock3 size={22} /></div><div><h2>출퇴근 체크</h2><p>우리직업학교</p></div><span className={'pill ' + (current.out ? 'neutral' : current.in ? 'green' : 'neutral')}>{current.out ? '퇴근 완료' : current.in ? '근무 중' : '출근 전'}</span></div>
    <div className="clock-wrap"><div className="clock">{date ? formatTime(date) : '--:--:--'}</div><span>현재 시간 · KST</span></div>
    <div className="attendance-times"><div><span><LogIn size={15} /> 출근 시간</span><strong>{current.in || '--:--:--'}</strong></div><div><span><LogOut size={15} /> 퇴근 시간</span><strong>{current.out || '--:--:--'}</strong></div></div>
    <div className="attendance-actions"><label className="location-select"><Building2 size={16} /><select aria-label="근무 장소" value={current.place || place} onChange={event => setPlace(event.target.value)} disabled={!!current.in}><option>회사</option><option>외근</option><option>재택</option></select><ChevronDown size={15} /></label><button className="btn primary" disabled={!date || !!current.in} onClick={() => check('in')}><LogIn size={17} /> 출근 체크</button><button className="btn secondary" disabled={!current.in || !!current.out} onClick={() => check('out')}><LogOut size={17} /> 퇴근 체크</button></div>
  </article>;
}
