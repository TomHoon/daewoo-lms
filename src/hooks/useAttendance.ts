'use client';

import { useEffect, useState } from 'react';
import { intranetModule } from '@/config/intranetModules';
import { readIntranet, writeIntranet } from '@/services/intranetService';

interface AttendanceRecord {
  in?: string;
  out?: string;
  date: string;
  place?: string;
}

export const formatTime = (date: Date) => new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(date);
const dayKey = (date: Date) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(date);
const stored = (): AttendanceRecord => { try { return JSON.parse(localStorage.getItem('lms-attendance') || '{}'); } catch { return { date: '' }; } };

export function useAttendance(showToast: (message: string) => void) {
  const [date, setDate] = useState<Date | null>(null);
  const [attendance, setAttendance] = useState<AttendanceRecord>({ date: '' });
  const [place, setPlace] = useState('회사');

  useEffect(() => { setDate(new Date()); setAttendance(stored()); const timer = setInterval(() => setDate(new Date()), 1000); return () => clearInterval(timer); }, []);
  const today = date ? dayKey(date) : '';
  const current = attendance.date === today ? attendance : { date: today };

  function check(which: 'in' | 'out') {
    if (!date || (which === 'out' && !current.in) || current[which]) return;
    const updated = { ...current, [which]: formatTime(new Date()), date: today, place: current.place || place };
    setAttendance(updated);
    localStorage.setItem('lms-attendance', JSON.stringify(updated));
    const module = intranetModule('diligence');
    if (module) {
      const rows = readIntranet(module);
      const id = `dashboard-attendance-${today}`;
      const values = { 번호: '—', 직원명: '가상 관리자', 근무형태: updated.place ?? '회사', 근무일: today, '출근/퇴근시간': [updated.in, updated.out].filter(Boolean).join(' / '), 근무시간: '—', 지각여부: '—', 비고: '대시보드 출퇴근 체크' };
      const next = rows.some(row => row.id === id) ? rows.map(row => row.id === id ? { ...row, values } : row) : [{ id, createdAt: today, values }, ...rows];
      writeIntranet(module, next);
    }
    showToast(which === 'in' ? '출근 시간이 기록되었습니다.' : '퇴근 시간이 기록되었습니다.');
  }

  return { date, current, place, setPlace, check };
}
