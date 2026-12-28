'use client';

import { useState } from 'react';
import { Check, Copy, Laptop, Monitor, Smartphone, Wrench } from 'lucide-react';
import { useWorkspace } from '@/hooks/useWorkspace';

export function ServiceInfo() {
  const { openModal, showToast } = useWorkspace();
  const [copied, setCopied] = useState('');
  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setTimeout(() => setCopied(''), 1600);
    } catch { showToast('복사할 값: ' + value); }
  }
  const request = (title: string) => openModal({ title, description: '요청 내용을 작성해 주세요. 현재 화면에서는 신청 내용을 미리 확인할 수 있습니다.', kind: 'request' });

  return <article className="card service-card"><div className="card-heading"><div className="heading-icon blue"><Monitor size={22} /></div><div><h2>서비스 정보</h2><p>DaewooHRD V2 샘플</p></div><span className="pill green"><span className="status-dot" /> 이용 중</span></div>
    <div className="service-details"><div className="service-line"><div className="detail-label"><Laptop size={17} /> 솔루션 사용기간</div><div className="detail-value">2020.01.01 – 2030.12.31</div></div><div className="service-line"><div className="detail-label"><Smartphone size={17} /> APP 사용기간</div><div className="detail-value">2016.05.18 – 2030.12.31</div></div></div>
    <div className="credentials"><div><span>로그인 ID</span><button onClick={() => copy('wrhrd')}>wrhrd {copied === 'wrhrd' ? <Check size={14} /> : <Copy size={14} />}</button></div><div><span>APP 코드</span><button onClick={() => copy('wooriv2')}>wooriv2 {copied === 'wooriv2' ? <Check size={14} /> : <Copy size={14} />}</button></div></div>
    <div className="service-actions"><button className="btn secondary" onClick={() => request('앱 사용 신청')}><Smartphone size={17} /> 앱 사용 신청</button><button className="btn secondary" onClick={() => request('유지보수 신청')}><Wrench size={17} /> 유지보수 신청</button></div>
  </article>;
}
