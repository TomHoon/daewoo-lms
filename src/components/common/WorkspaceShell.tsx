'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { FolderOpen, X } from 'lucide-react';
import { Toast } from './Toast';
import { WorkspaceContext } from '@/hooks/useWorkspace';
import type { Area, WorkspaceActions, WorkspaceModal } from '@/types/workspace';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';

export function WorkspaceShell({ area, children }: { area: Area; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState<WorkspaceModal | null>(null);
  const [toast, setToast] = useState('');
  const [request, setRequest] = useState('');

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 3000);
    return () => clearTimeout(timer);
  }, [toast]);
  useEffect(() => {
    if (!modal && !menuOpen) return;
    function close(event: KeyboardEvent) {
      if (event.key === 'Escape') { setModal(null); setMenuOpen(false); }
    }
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [modal, menuOpen]);

  const actions: WorkspaceActions = {
    openModal: (next) => { setRequest(''); setModal(next); },
    showToast: setToast,
  };

  return (
    <WorkspaceContext.Provider value={actions}>
      <div className="app" data-area={area}>
        {menuOpen && <button className="scrim" aria-label="메뉴 닫기" onClick={() => setMenuOpen(false)} />}
        <Sidebar area={area} open={menuOpen} close={() => setMenuOpen(false)} openModal={actions.openModal} />
        <div className="shell">
          <Header area={area} openMenu={() => setMenuOpen(true)} openModal={actions.openModal} />
          <main>{children}<Footer area={area} /></main>
        </div>
        {modal && <div className="modal-backdrop" onClick={() => setModal(null)}>
          <section className="modal" role="dialog" aria-modal="true" aria-label={modal.title} onClick={event => event.stopPropagation()}>
            <div className="modal-title"><h2>{modal.title}</h2><button className="icon-button" aria-label="닫기" onClick={() => setModal(null)}><X size={22} /></button></div>
            <p>{modal.description}</p>
            {modal.kind === 'list' && <div className="modal-empty"><FolderOpen size={36} strokeWidth={1.5} /></div>}
            {modal.kind === 'request' && <><label className="request-label">요청 내용<textarea value={request} onChange={event => setRequest(event.target.value)} placeholder="신청 내용을 입력하세요" rows={4} /></label><div className="modal-actions"><button className="btn secondary" onClick={() => setModal(null)}>취소</button><button className="btn primary" disabled={!request.trim()} onClick={() => { setModal(null); setToast('미리보기에서 신청 내용을 확인했습니다. 실제 전송은 연결 후 가능합니다.'); }}>신청 확인</button></div></>}
            {modal.kind !== 'request' && <div className="modal-actions"><button className="btn primary" onClick={() => setModal(null)}>확인</button></div>}
          </section>
        </div>}
        {toast && <Toast message={toast} />}
      </div>
    </WorkspaceContext.Provider>
  );
}
