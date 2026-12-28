import type { ReactNode } from 'react';

export function FormField({ id, label, children, hint, error, full = false }: { id: string; label: string; children: ReactNode; hint?: string; error?: string; full?: boolean }) {
  return <div className={'course-field' + (full ? ' full' : '')} id={`${id}-field`}>
    <label htmlFor={id} className="course-label">{label}</label>
    {children}
    {hint && <p className="course-hint">{hint}</p>}
    {error && <p className="course-error" role="alert">{error}</p>}
  </div>;
}
