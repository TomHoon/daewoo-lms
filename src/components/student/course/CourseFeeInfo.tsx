import { FormField } from '@/components/common/FormField';
import { FormSection } from '@/components/common/FormSection';
import { MoneyInput } from '@/components/common/MoneyInput';
import type { useCourseForm } from '@/hooks/useCourseForm';

type Form = ReturnType<typeof useCourseForm>;

export function CourseFeeInfo({ form }: { form: Form }) {
  const { values, setField, errors } = form;
  return <FormSection id="fees" title="교육과정 수강료 정보">
    <FormField id="tuitionFee" label="수강료" error={errors.tuitionFee}><MoneyInput id="tuitionFee" value={values.tuitionFee} onChange={value => setField('tuitionFee', value)} error={!!errors.tuitionFee} /></FormField>
    <FormField id="tuitionVisibility" label="수강료 노출여부"><select id="tuitionVisibility" value={values.tuitionVisibility} onChange={event => setField('tuitionVisibility', event.target.value)}><option value="숨김">숨김</option><option value="노출">노출</option></select></FormField>
    <FormField id="governmentSupport" label="정부지원금" error={errors.governmentSupport}><MoneyInput id="governmentSupport" value={values.governmentSupport} onChange={value => setField('governmentSupport', value)} error={!!errors.governmentSupport} /></FormField>
    <FormField id="personalCostDescription" label="본인부담금" full hint="금액 또는 부담 조건에 대한 설명을 입력합니다."><textarea id="personalCostDescription" rows={4} value={values.personalCostDescription} onChange={event => setField('personalCostDescription', event.target.value)} placeholder="본인부담금 설명 입력" /></FormField>
  </FormSection>;
}
