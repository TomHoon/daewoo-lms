import { FormField } from '@/components/common/FormField';
import { FormSection } from '@/components/common/FormSection';
import { DateRangePicker } from '@/components/common/DateRangePicker';
import { campusOptions, courseStatuses } from '@/mocks/courseCatalog';
import { useCourseCatalog } from '@/hooks/useCourseCatalog';
import type { useCourseForm } from '@/hooks/useCourseForm';

type Form = ReturnType<typeof useCourseForm>;

export function CourseBasicInfo({ form }: { form: Form }) {
  const { values, setField, errors } = form;
  const { catalog } = useCourseCatalog();
  const programs = catalog.programs.filter(item => !item.hidden);
  return <FormSection id="basic" title="기본정보" description="과정의 기본 운영 정보를 입력합니다.">
    <FormField id="occupationId" required label="훈련직종" error={errors.occupationId}><select id="occupationId" value={values.occupationId} onChange={event => { setField('occupationId', event.target.value); setField('programId', ''); }}><option value="">훈련직종 선택</option>{catalog.fields.filter(item => !item.hidden).map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></FormField>
    <FormField id="programId" required label="교육과정" hint="훈련분야설정에 등록된 교육과정입니다." error={errors.programId}><select id="programId" value={values.programId} onChange={event => setField('programId', event.target.value)}><option value="">교육과정 선택</option>{programs.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></FormField>
    <FormField id="status" label="상태"><select id="status" value={values.status} onChange={event => setField('status', event.target.value)}>{courseStatuses.map(status => <option key={status} value={status}>{status}</option>)}</select></FormField>
    <FormField id="campusId" label="캠퍼스" error={errors.campusId}><select id="campusId" value={values.campusId} onChange={event => setField('campusId', event.target.value)}><option value="">캠퍼스 선택</option>{campusOptions.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select></FormField>
    <FormField id="trainingCode" label="훈련코드"><input id="trainingCode" value={values.trainingCode} onChange={event => setField('trainingCode', event.target.value)} placeholder="훈련코드 입력" /></FormField>
    <FormField id="courseName" required label="과정명" error={errors.courseName}><input id="courseName" value={values.courseName} onChange={event => setField('courseName', event.target.value)} placeholder="과정명 입력" /></FormField>
    <FormField id="courseCategory" label="과정구분"><input id="courseCategory" value={values.courseCategory} onChange={event => setField('courseCategory', event.target.value)} placeholder="과정구분 입력" /></FormField>
    <FormField id="courseNameColor" label="과정명 색상"><div className="course-color-picker"><input id="courseNameColor" type="color" value={values.courseNameColor} onChange={event => setField('courseNameColor', event.target.value)} /><span>{values.courseNameColor.toUpperCase()}</span></div></FormField>
    <FormField id="recruitmentType" label="모집분류"><select id="recruitmentType" value={values.recruitmentType} onChange={event => setField('recruitmentType', event.target.value)}><option value="기간확정">기간확정</option><option value="별도문의">별도문의</option><option value="수시모집">수시모집</option></select></FormField>
    <FormField id="endDate" label="교육 시작일 · 종료일" full error={errors.startDate || errors.endDate}><DateRangePicker startId="startDate" endId="endDate" start={values.startDate} end={values.endDate} onStartChange={value => setField('startDate', value)} onEndChange={value => setField('endDate', value)} error={!!errors.endDate} /></FormField>
  </FormSection>;
}
