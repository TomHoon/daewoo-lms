'use client';

import { X } from 'lucide-react';

export function ConfirmDialog({ title, description, confirmLabel, onConfirm, onClose, busy = false }: { title: string; description: string; confirmLabel: string; onConfirm: () => void; onClose: () => void; busy?: boolean }) {
  return <div className="modal-backdrop" onClick={onClose}><section className="modal" role="dialog" aria-modal="true" aria-label={title} onClick={event => event.stopPropagation()}>
    <div className="modal-title"><h2>{title}</h2><button className="icon-button" type="button" aria-label="닫기" onClick={onClose}><X size={22} /></button></div>
    <p>{description}</p><div className="modal-actions"><button className="btn secondary" type="button" onClick={onClose}>돌아가기</button><button className="btn primary" type="button" disabled={busy} onClick={onConfirm}>{busy ? '처리 중...' : confirmLabel}</button></div>
  </section></div>;
}
