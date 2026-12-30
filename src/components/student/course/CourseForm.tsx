'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronRight, Save, X } from 'lucide-react';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { useCourseForm } from '@/hooks/useCourseForm';
import { useWorkspace } from '@/hooks/useWorkspace';
import type { CourseFormValues, CourseSavePayload } from '@/types/course';
import { saveCourse } from '@/services/courseService';
import { CourseBasicInfo } from './CourseBasicInfo';
import { CourseFeeInfo } from './CourseFeeInfo';
import { CourseAllowanceInfo } from './CourseAllowanceInfo';
import { CourseDetailInfo } from './CourseDetailInfo';
import { CourseContentInfo } from './CourseContentInfo';
import { CourseImageInfo } from './CourseImageInfo';
import './course.css';

const sections = [
  { id: 'basic', label: '기본정보' }, { id: 'fees', label: '수강료' }, { id: 'allowance', label: '훈련수당' },
  { id: 'details', label: '상세정보' }, { id: 'content', label: '과정소개' }, { id: 'images', label: '첨부이미지' },
];

export function CourseForm({ initialValues, mode = 'create', onSave }: { initialValues?: CourseFormValues; mode?: 'create' | 'edit'; onSave?: (payload: CourseSavePayload) => Promise<unknown> }) {
  const form = useCourseForm(initialValues);
  const router = useRouter();
  const { showToast } = useWorkspace();
  const [dialog, setDialog] = useState<'save' | 'cancel' | null>(null);
  const [busy, setBusy] = useState(false);
  const pageTitle = mode === 'create' ? '과정등록' : '과정수정';
  useEffect(() => {
    if (!form.isDirty) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ''; };
    const guardLink = (event: MouseEvent) => {
      const link = (event.target as Element).closest('a[href]');
      if (link && !window.confirm('작성 중인 내용이 사라집니다. 이동할까요?')) event.preventDefault();
    };
    window.addEventListener('beforeunload', warn);
    document.addEventListener('click', guardLink, true);
    return () => { window.removeEventListener('beforeunload', warn); document.removeEventListener('click', guardLink, true); };
  }, [form.isDirty]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors = form.validate();
    const first = Object.keys(errors)[0];
    if (first) {
      requestAnimationFrame(() => {
        const field = document.getElementById(`${first}-field`);
        field?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        field?.querySelector<HTMLElement>('input, select, textarea, button')?.focus({ preventScroll: true });
      });
      showToast('입력 내용을 확인해 주세요.');
      return;
    }
    setDialog('save');
  }

  async function confirm() {
    if (dialog === 'cancel') { setDialog(null); router.push('/student/course/list'); return; }
    if (dialog !== 'save') return;
    setBusy(true);
    try { await form.save(onSave ?? saveCourse); setDialog(null); window.sessionStorage.setItem('course-flash', mode === 'create' ? '과정이 등록되었습니다.' : '과정이 수정되었습니다.'); router.push('/student/course/list'); }
    catch { showToast('저장에 실패했습니다. 다시 시도해 주세요.'); }
    finally { setBusy(false); }
  }

  return <form className="course-page" noValidate onSubmit={submit}>
    <nav className="course-breadcrumb" aria-label="현재 위치"><Link href="/student">학생관리</Link><ChevronRight size={15} /><span>과정관리</span><ChevronRight size={15} /><strong>{pageTitle}</strong></nav>
    <div className="course-page-heading"><div><p>COURSE MANAGEMENT</p><h1>{pageTitle}</h1><span>교육과정 운영에 필요한 정보를 입력합니다. <b className="course-required">* 필수 입력</b></span></div><label className="course-toggle"><input type="checkbox" checked={form.values.showBasicDescription} onChange={event => form.setField('showBasicDescription', event.target.checked)} /><span className="toggle-track" /><span>기본설명 표시</span></label></div>
    <nav className="course-tabs" aria-label="과정등록 섹션 바로가기">{sections.map(section => <button key={section.id} type="button" onClick={() => document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>{section.label}</button>)}</nav>
    <CourseBasicInfo form={form} />
    <CourseFeeInfo form={form} />
    <CourseAllowanceInfo form={form} />
    <CourseDetailInfo form={form} />
    <CourseContentInfo form={form} />
    <CourseImageInfo form={form} />
    <div className="course-actions"><span>입력한 내용은 이 브라우저의 Mock 데이터로 저장됩니다.</span><div><button className="btn secondary" type="button" onClick={() => form.isDirty ? setDialog('cancel') : router.push('/student/course/list')}><X size={16} /> 취소</button><button className="btn primary" type="submit"><Save size={16} /> 저장</button></div></div>
    {dialog && <ConfirmDialog title={dialog === 'save' ? '과정을 저장할까요?' : '입력을 취소할까요?'} description={dialog === 'save' ? '입력한 내용을 브라우저의 Mock 데이터로 저장합니다.' : '입력한 내용이 사라지고 과정목록으로 이동합니다.'} confirmLabel={dialog === 'save' ? '저장' : '취소하고 이동'} onConfirm={confirm} onClose={() => setDialog(null)} busy={busy} />}
  </form>;
}
