'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { CheckboxGroup } from '@/components/common/CheckboxGroup';
import { FormField } from '@/components/common/FormField';
import { FormSection } from '@/components/common/FormSection';
import { ImageUpload } from '@/components/common/ImageUpload';
import { TimeRangePicker } from '@/components/common/TimeRangePicker';
import { teacherOptions } from '@/mocks/courseMock';
import type { useCourseForm } from '@/hooks/useCourseForm';
import { TeacherSelectModal } from './TeacherSelectModal';

type Form = ReturnType<typeof useCourseForm>;
const numberValue = (value: string) => value === '' ? null : Number(value);

export function CourseDetailInfo({ form }: { form: Form }) {
  const { values, setField, errors } = form;
  const [teacherModalOpen, setTeacherModalOpen] = useState(false);
  return <FormSection id="details" title="과정 상세정보">
    <FormField id="representativeImage" label="대표이미지" full error={errors.representativeImage}><ImageUpload id="representativeImage" images={form.coverImage ? [form.coverImage] : []} emptyLabel="대표이미지를 등록하세요" onFiles={files => { if (files[0]) form.setRepresentative(files[0]); }} onRemove={form.removeRepresentative} /></FormField>
    <FormField id="classEndTime" label="수업 시작시간 · 종료시간" error={errors.classEndTime}><TimeRangePicker startId="classStartTime" endId="classEndTime" start={values.classStartTime} end={values.classEndTime} onStartChange={value => setField('classStartTime', value)} onEndChange={value => setField('classEndTime', value)} error={!!errors.classEndTime} /></FormField>
    <FormField id="dailyHours" label="하루수업시간" hint="시간을 직접 입력합니다. 자동 계산은 적용되지 않습니다." error={errors.dailyHours}><div className="unit-input"><input id="dailyHours" type="number" min="0" step="0.5" value={values.dailyHours ?? ''} onChange={event => setField('dailyHours', numberValue(event.target.value))} /><span>시간</span></div></FormField>
    <FormField id="weekdays" label="수업요일" full><CheckboxGroup selected={values.weekdays} onChange={days => setField('weekdays', days)} /></FormField>
    <FormField id="classDays" label="수업일수" error={errors.classDays}><div className="unit-input"><input id="classDays" type="number" min="0" step="1" value={values.classDays ?? ''} onChange={event => setField('classDays', numberValue(event.target.value))} /><span>일</span></div></FormField>
    <FormField id="capacity" label="승인인원" error={errors.capacity}><div className="unit-input"><input id="capacity" type="number" min="0" step="1" value={values.capacity ?? ''} onChange={event => setField('capacity', numberValue(event.target.value))} /><span>명</span></div></FormField>
    <FormField id="location" label="교육장소"><input id="location" value={values.location} onChange={event => setField('location', event.target.value)} placeholder="교육장소 입력" /></FormField>
    <FormField id="leadTeacherId" label="담임교사"><select id="leadTeacherId" value={values.leadTeacherId} onChange={event => setField('leadTeacherId', event.target.value)}><option value="">담임교사 선택</option>{teacherOptions.map(teacher => <option value={teacher.id} key={teacher.id}>{teacher.name}</option>)}</select></FormField>
    <FormField id="teacherIds" label="교사선택" full hint="최대 10명까지 선택할 수 있습니다." error={errors.teacherIds}><button id="teacherIds" type="button" className="btn secondary select-teachers" onClick={() => setTeacherModalOpen(true)}>교사 선택 · {values.teacherIds.length}명</button><div className="teacher-chips">{values.teacherIds.map(id => { const teacher = teacherOptions.find(item => item.id === id); return teacher && <span className="teacher-chip" key={id}>{teacher.name}<button type="button" aria-label={`${teacher.name} 선택 해제`} onClick={() => setField('teacherIds', values.teacherIds.filter(value => value !== id))}><X size={14} /></button></span>; })}</div></FormField>
    <FormField id="hrdLink" label="HRD링크" full hint="http 또는 https로 시작하는 과정 주소를 입력합니다." error={errors.hrdLink}><input id="hrdLink" type="url" aria-invalid={!!errors.hrdLink} value={values.hrdLink} onChange={event => setField('hrdLink', event.target.value)} placeholder="https://..." /></FormField>
    <FormField id="customFields" label="사용자 정의 추가정보" full hint="필요한 항목명과 항목값을 입력합니다."><div className="custom-fields">{values.customFields.map((field, index) => <div className="custom-field-row" key={index}><input aria-label={`추가정보 ${index + 1} 항목명`} placeholder="항목명" value={field.name} onChange={event => setField('customFields', values.customFields.map((item, i) => i === index ? { ...item, name: event.target.value } : item))} /><input aria-label={`추가정보 ${index + 1} 항목값`} placeholder="항목값" value={field.value} onChange={event => setField('customFields', values.customFields.map((item, i) => i === index ? { ...item, value: event.target.value } : item))} /></div>)}</div></FormField>
    {teacherModalOpen && <TeacherSelectModal selected={values.teacherIds} onChange={ids => setField('teacherIds', ids)} onClose={() => setTeacherModalOpen(false)} />}
  </FormSection>;
}
