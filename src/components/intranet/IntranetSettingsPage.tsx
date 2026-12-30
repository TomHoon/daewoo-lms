'use client';

import { useEffect, useMemo, useState } from 'react';
import type { IntranetModule } from '@/config/intranetModules';
import { useWorkspace } from '@/hooks/useWorkspace';
import { readIntranet, writeIntranet } from '@/services/intranetService';
import { ModuleHeader } from './ModuleHeader';
import './intranet.css';

const switchPattern = /(_use$|_same$|_ssl$|_join$|_del$|_all$|^is_)/;
const categoryNames: Record<string, string[]> = {
  config: ['기관 정보', '연락처 및 사업자', '사이트 및 개인정보', '회원 운영', '연동 및 점검'],
  design: ['전체 레이아웃', '비주얼 및 푸터', '좌측 영역', '우측 영역', '퀵 메뉴'],
  'config-access': ['접근 권한'], 'config-levelname': ['레벨명'],
};
const labelOverrides: Record<string, string> = { set_addr1: '기본주소', set_addr2: '상세주소', set_old_addr: '구주소', set_lat_pos: '위도', set_lon_pos: '경도', set_zip: '우편번호', set_sms_id: 'SMS 계정', set_sms_pw: 'SMS 비밀번호', quick_width: '퀵 메뉴 너비', quick_top: '퀵 메뉴 상단 위치' };

export function IntranetSettingsPage({ module }: { module: IntranetModule }) {
  const { showToast } = useWorkspace();
  const [values, setValues] = useState<Record<string, string>>({});
  const [section, setSection] = useState(0);
  const [dirty, setDirty] = useState(false);
  const fields = module.fields.filter(field => !field.name.endsWith('_del'));
  const sections = useMemo(() => {
    if (module.slug === 'config-access') return [{ title: '접근 권한', fields }];
    const labels = categoryNames[module.slug] ?? ['기본 설정'];
    const chunk = Math.ceil(fields.length / labels.length);
    return labels.map((title, index) => ({ title, fields: fields.slice(index * chunk, (index + 1) * chunk) }));
  }, [fields, module.slug]);
  useEffect(() => { setValues(readIntranet(module)[0]?.values ?? {}); }, [module]);
  useEffect(() => { const warn = (event: BeforeUnloadEvent) => { if (dirty) event.preventDefault(); }; window.addEventListener('beforeunload', warn); return () => window.removeEventListener('beforeunload', warn); }, [dirty]);
  const update = (name: string, value: string) => { setValues(current => ({ ...current, [name]: value })); setDirty(true); };
  const save = () => { const data = readIntranet(module); writeIntranet(module, [{ id: data[0]?.id ?? crypto.randomUUID(), createdAt: new Date().toISOString().slice(0, 10), values }, ...data.slice(1)]); setDirty(false); showToast('Mock 설정을 저장했습니다.'); };
  return <div className="intra-page"><ModuleHeader module={module} description="설정 항목을 분류별로 확인하고 변경합니다." /><div className="intra-settings-layout"><nav className="intra-settings-nav" aria-label="설정 분류">{sections.map((item, index) => <button key={item.title} className={section === index ? 'selected' : ''} onClick={() => setSection(index)}>{item.title}</button>)}</nav><section className="intra-settings-content"><div className="intra-settings-title"><h2>{sections[section]?.title}</h2><p>변경 내용은 이 브라우저의 Mock 데이터에 저장됩니다.</p></div>{module.slug === 'config-access' ? <div className="intra-permissions"><div className="intra-setting-row"><div><strong>관리자 선택</strong><p>권한 설정 대상</p></div><input value={values.user_id ?? ''} onChange={event => update('user_id', event.target.value)} placeholder="가상 관리자" /></div><div className="intra-setting-row"><div><strong>동일권한자 선택</strong><p>동일한 권한 그룹</p></div><input value={values.user_grp ?? ''} onChange={event => update('user_grp', event.target.value)} placeholder="가상 권한 그룹" /></div>{module.columns.slice(2).map(name => <div className="intra-setting-row" key={name}><div><strong>{name}</strong><p>이 메뉴의 접근 허용 여부</p></div><label className="intra-switch"><input type="checkbox" checked={values[`access-${name}`] === '허용'} onChange={event => update(`access-${name}`, event.target.checked ? '허용' : '제한')} /><span /></label></div>)}</div> : sections[section]?.fields.map(field => <div className="intra-setting-row" key={field.name}><div><strong>{labelOverrides[field.name] ?? field.label ?? field.name}</strong><p>{field.name.endsWith('_pw') ? '민감한 설정값은 브라우저 저장소에 기록하지 않습니다.' : '운영 환경에 맞는 값을 선택하거나 입력하세요.'}</p></div>{field.name.endsWith('_pw') ? <span className="intra-muted">API 연결 후 설정</span> : switchPattern.test(field.name) || field.type === 'checkbox' ? <label className="intra-switch"><input type="checkbox" checked={values[field.name] === '사용'} onChange={event => update(field.name, event.target.checked ? '사용' : '미사용')} /><span /></label> : field.type === 'file' ? <input type="file" accept="image/*" onChange={event => update(field.name, event.target.files?.[0]?.name ?? '')} /> : field.type === 'textarea' ? <textarea value={values[field.name] ?? ''} onChange={event => update(field.name, event.target.value)} /> : <input value={values[field.name] ?? ''} onChange={event => update(field.name, event.target.value)} />}</div>)}<div className="intra-settings-actions"><button className="btn primary" onClick={save} disabled={!dirty}>변경사항 저장</button></div></section></div></div>;
}
