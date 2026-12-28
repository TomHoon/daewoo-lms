'use client';

export function MoneyInput({ id, value, onChange, error }: { id: string; value: number; onChange: (value: number) => void; error?: boolean }) {
  return <div className="money-input"><input id={id} inputMode="numeric" aria-invalid={error || undefined} value={value.toLocaleString('ko-KR')} onChange={event => {
    const digits = event.target.value.replace(/[^\d]/g, '');
    onChange(digits ? Number(digits) : 0);
  }} /><span>원</span></div>;
}
