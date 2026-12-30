'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { IntranetField, IntranetModule } from '@/config/intranetModules';
import { collectionFor } from '@/config/intranetModules';
import { useWorkspace } from '@/hooks/useWorkspace';
import { readIntranet, writeIntranet } from '@/services/intranetService';
import { RichTextEditor } from '@/components/common/RichTextEditor';
import { ModuleHeader } from './ModuleHeader';
import './intranet.css';

const groups: Record<string, { title: string; starts: string }[]> = {
  'member-add': [{ title: '계정 및 기본 정보', starts: 'user_id' }, { title: '연락 및 수신 설정', starts: 'user_email_id' }, { title: '소속 기업', starts: 'ent_name' }],
  'design-menu-add': [{ title: '메뉴 정보', starts: 'mn_name' }, { title: '연결 대상', starts: 'module_link' }, { title: '이미지 및 콘텐츠', starts: 'mn_img0' }],
  'jboard-add': [{ title: '게시판 기본 정보', starts: 'ej_code' }, { title: '표시 및 기능', starts: 'ej_cate' }, { title: '권한', starts: 'ej_access_same' }],
  'banner-add': [{ title: '배너 정보', starts: 'b_code' }, { title: '위치 및 연결', starts: 'b_pos' }, { title: '표시 설정', starts: 'b_memo' }],
  'popup-add': [{ title: '팝업 정보', starts: 'p_code' }, { title: '위치와 기간', starts: 'p_pos' }, { title: '콘텐츠', starts: 'p_content' }],
};
const requiredNames: Record<string, string[]> = { 'member-add': ['user_id', 'user_name'], 'design-menu-add': ['mn_name'], 'op-menu-add': ['op_title0'], 'op-link-add': ['op_title', 'op_link'], 'page-add': ['pg_title'], 'history-add': ['hs_year[]', 'hs_text[]'], 'facility-add': ['fc_text[]'], 'jboard-add': ['ej_code', 'ej_name'], 'banner-add': ['b_code', 'b_name'], 'popup-add': ['p_code', 'p_title'] };
const booleanNames = /(^is_|_use$|_same$|_ssl$|_sitemap$|_onepage$|_recep$|_link$)/;
const dateNames = /(_date$|_start$|_end$|_birth$)/;
const longNames = /(_html$|_conts?$|_memo$|_text\[\]$|_desc$)/;
const fileNames = /(_img\d*$|_logo$|_stamp$)/;
const choices: Record<string, string[]> = { user_lunar: ['양력', '음력'], user_sex: ['남', '여'], b_target: ['현재 창', '새 창'], p_window: ['레이어', '새 창'], p_type: ['HTML', '이미지'], p_pos: ['메인', '전체'], ej_type: ['일반', '갤러리', '자료실'], ej_intra: ['인트라넷', '홈페이지'], wrap_align: ['왼쪽', '가운데', '오른쪽'] };
const labelOverrides: Record<string, string> = { 'user_addr1': '기본주소', 'user_addr2': '상세주소', 'set_addr1': '기본주소', 'set_addr2': '상세주소', 'hs_year[]': '연도', 'hs_month[]': '월', 'hs_day[]': '일', 'hs_text[]': '연혁 내용', 'hs_use[]': '표시 여부', 'fc_img[]': '시설 이미지', 'fc_text[]': '시설 설명', 'fc_use[]': '표시 여부', 'p_content': '팝업 내용' };

function sectionsFor(module: IntranetModule) {
  const marks = groups[module.slug];
  if (!marks) return [{ title: module.title.replace('등록', '정보'), fields: module.fields }];
  return marks.map((mark, index) => ({ title: mark.title, fields: module.fields.slice(module.fields.findIndex(field => field.name === mark.starts), index + 1 < marks.length ? module.fields.findIndex(field => field.name === marks[index + 1].starts) : undefined) }));
}

export function IntranetFormPage({ module }: { module: IntranetModule }) {
  const { showToast } = useWorkspace();
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const dirty = Object.values(values).some(Boolean) && !saved;
  const listSlug = collectionFor(module.slug);
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('id');
    if (id) { const record = readIntranet(module).find(row => row.id === id); if (record) { setEditing(id); setValues(record.values); } }
  }, [module]);
  useEffect(() => { const warn = (event: BeforeUnloadEvent) => { if (dirty) event.preventDefault(); }; window.addEventListener('beforeunload', warn); return () => window.removeEventListener('beforeunload', warn); }, [dirty]);
  const update = (name: string, value: string) => { setValues(current => ({ ...current, [name]: value })); setErrors(current => ({ ...current, [name]: '' })); setSaved(false); };
  const save = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors = Object.fromEntries((requiredNames[module.slug] ?? []).filter(name => !values[name]?.trim()).map(name => [name, '필수 항목을 입력해 주세요.']));
    if (module.slug === 'member-add' && values.user_pw && values.user_pw !== values.user_pw_chk) nextErrors.user_pw_chk = '비밀번호가 일치하지 않습니다.';
    if (module.slug === 'popup-add' && values.p_start && values.p_end && values.p_start > values.p_end) nextErrors.p_end = '시작일 이후 날짜를 선택해 주세요.';
    setErrors(nextErrors); if (Object.keys(nextErrors).length) return;
    const data = readIntranet(module);
    const named = { ...values };
    for (const field of module.fields) if (!field.name.includes('pw')) named[field.label] = values[field.name] ?? '';
    delete named.user_pw; delete named.user_pw_chk;
    if (module.slug === 'history-add') { named['연'] = values['hs_year[]'] ?? ''; named['월'] = values['hs_month[]'] ?? ''; named['일'] = values['hs_day[]'] ?? ''; named['연혁'] = values['hs_text[]'] ?? ''; named['출력여부'] = values['hs_use[]'] ?? ''; }
    if (module.slug === 'banner-add') { named['배너명/링크'] = [values.b_name, values.b_url].filter(Boolean).join(' / '); named['배너위치'] = values.b_pos ?? ''; named['상태'] = values.b_use ?? ''; }
    if (module.slug === 'popup-add') { named['제목'] = values.p_title ?? ''; named['위치'] = values.p_pos ?? ''; named['상태'] = values.p_use ?? ''; }
    if (module.slug === 'member-add') { named['이름아이디'] = [values.user_name, values.user_id].filter(Boolean).join(' / '); named['연락처'] = [values.user_tel1, values.user_tel2, values.user_tel3].filter(Boolean).join('-'); named['메일주소'] = [values.user_email_id, values.user_email_domain].filter(Boolean).join('@'); }
    const row = { id: editing ?? crypto.randomUUID(), createdAt: new Date().toISOString().slice(0, 10), values: named, status: '사용' };
    writeIntranet(module, editing ? data.map(item => item.id === editing ? row : item) : [row, ...data]);
    setValues({}); setEditing(null); setSaved(true); showToast('Mock 데이터에 저장했습니다.');
  };
  const renderField = (field: IntranetField) => {
    const name = field.name; const label = labelOverrides[name] ?? field.label; const value = values[name] ?? ''; const required = requiredNames[module.slug]?.includes(name);
    if (name.endsWith('_del')) return null;
    return <label className="intra-field" key={name}><span>{label}{required && <em>필수</em>}</span>
      {longNames.test(name) && ['pg_conts', 'p_content'].includes(name) ? <RichTextEditor label={label} value={value} onChange={html => update(name, html)} /> :
      longNames.test(name) || field.type === 'textarea' ? <textarea value={value} onChange={event => update(name, event.target.value)} rows={4} /> :
      fileNames.test(name) || field.type === 'file' ? <input type="file" accept="image/*,.pdf" onChange={event => update(name, event.target.files?.[0]?.name ?? '')} /> :
      choices[name] ? <select value={value} onChange={event => update(name, event.target.value)}><option value="">선택</option>{choices[name].map(choice => <option key={choice}>{choice}</option>)}</select> :
      booleanNames.test(name) || field.type === 'checkbox' || field.type === 'radio' ? <select value={value} onChange={event => update(name, event.target.value)}><option value="">선택</option><option value="사용">사용</option><option value="미사용">미사용</option></select> :
      <input type={dateNames.test(name) ? 'date' : name.includes('email') ? 'email' : name.includes('pw') ? 'password' : 'text'} value={value} onChange={event => update(name, event.target.value)} />}
      {errors[name] && <small role="alert">{errors[name]}</small>}
    </label>;
  };
  return <div className="intra-page"><ModuleHeader module={module} description="입력 항목을 작성하고 Mock 데이터에 저장합니다." action={<Link className="btn secondary" href={`/intranet/work/${listSlug}`} onClick={event => { if (dirty && !window.confirm('작성 중인 내용을 버리고 이동할까요?')) event.preventDefault(); }}>목록 보기</Link>} /><form onSubmit={save} className="intra-form-layout">{sectionsFor(module).map(section => <section className="card intra-form-section" key={section.title}><h2>{section.title}</h2><div className="intra-fields">{section.fields.map(renderField)}</div></section>)}<div className="intra-sticky-actions"><button className="btn secondary" type="button" onClick={() => { if (!dirty || window.confirm('입력 내용을 지울까요?')) { setValues({}); setErrors({}); } }}>초기화</button><button className="btn primary" type="submit">{editing ? '수정 저장' : '등록'}</button></div></form></div>;
}
