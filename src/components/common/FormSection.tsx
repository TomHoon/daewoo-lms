import type { ReactNode } from 'react';

export function FormSection({ id, title, description, children }: { id: string; title: string; description?: string; children: ReactNode }) {
  return <section className="card course-section" id={id} aria-labelledby={`${id}-title`}>
    <div className="course-section-heading"><h2 id={`${id}-title`}>{title}</h2>{description && <p>{description}</p>}</div>
    <div className="course-form-grid">{children}</div>
  </section>;
}
