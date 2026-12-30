import { FormField } from '@/components/common/FormField';
import { FormSection } from '@/components/common/FormSection';
import { MoneyInput } from '@/components/common/MoneyInput';
import type { useCourseForm } from '@/hooks/useCourseForm';

type Form = ReturnType<typeof useCourseForm>;

export function CourseAllowanceInfo({ form }: { form: Form }) {
  const { values, setField, errors } = form;
  return <FormSection id="allowance" title="훈련수당 정보">
    <FormField id="allowanceType" label="지급타입"><select id="allowanceType" value={values.allowanceType} onChange={event => setField('allowanceType', event.target.value)}><option value="매달지급">매달지급</option><option value="종료시지급">종료시지급</option></select></FormField>
    <FormField id="allowanceAmount" label="훈련수당" error={errors.allowanceAmount}><MoneyInput id="allowanceAmount" value={values.allowanceAmount} onChange={value => setField('allowanceAmount', value)} error={!!errors.allowanceAmount} /></FormField>
    <FormField id="feeAllowanceDescription" label="수강료 및 훈련수당 설명" full><textarea id="feeAllowanceDescription" rows={4} value={values.feeAllowanceDescription} onChange={event => setField('feeAllowanceDescription', event.target.value)} placeholder="수강료와 훈련수당에 대한 안내 입력" /></FormField>
  </FormSection>;
}
