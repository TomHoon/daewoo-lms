'use client';

export function DateRangePicker({ startId, endId, start, end, onStartChange, onEndChange, error }: { startId: string; endId: string; start: string; end: string; onStartChange: (value: string) => void; onEndChange: (value: string) => void; error?: boolean }) {
  return <div className="range-input"><input id={startId} type="date" aria-label="교육 시작일" value={start} onChange={event => onStartChange(event.target.value)} /><span>~</span><input id={endId} type="date" aria-label="교육 종료일" aria-invalid={error || undefined} value={end} onChange={event => onEndChange(event.target.value)} /></div>;
}
