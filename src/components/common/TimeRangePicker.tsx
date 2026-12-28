'use client';

export function TimeRangePicker({ startId, endId, start, end, onStartChange, onEndChange, error }: { startId: string; endId: string; start: string; end: string; onStartChange: (value: string) => void; onEndChange: (value: string) => void; error?: boolean }) {
  return <div className="range-input"><input id={startId} type="time" aria-label="수업 시작시간" value={start} onChange={event => onStartChange(event.target.value)} /><span>~</span><input id={endId} type="time" aria-label="수업 종료시간" aria-invalid={error || undefined} value={end} onChange={event => onEndChange(event.target.value)} /></div>;
}
