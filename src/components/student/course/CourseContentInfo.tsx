import { FormSection } from '@/components/common/FormSection';
import { RichTextEditor } from '@/components/common/RichTextEditor';
import type { useCourseForm } from '@/hooks/useCourseForm';

type Form = ReturnType<typeof useCourseForm>;

export function CourseContentInfo({ form }: { form: Form }) {
  const { values, setField } = form;
  return <FormSection id="content" title="교육과정 소개 및 상세내용" description="항목 제목과 내용을 자유롭게 편집할 수 있습니다.">
    {values.contents.map((item, index) => <details className="course-field full content-item" key={item.sortOrder} open={index < 2 ? true : undefined}>
      <summary>{String(index + 1).padStart(2, '0')} · {item.title || '새 항목'}<span>내용 편집</span></summary>
      <label className="course-label" htmlFor={`content-title-${index}`}>항목 {index + 1} 제목</label>
      <input id={`content-title-${index}`} value={item.title} onChange={event => setField('contents', values.contents.map((current, i) => i === index ? { ...current, title: event.target.value } : current))} />
      <span className="course-label editor-label">{item.title || `항목 ${index + 1}`} 내용</span>
      <RichTextEditor label={item.title || `항목 ${index + 1}`} value={item.content} onChange={html => setField('contents', values.contents.map((current, i) => i === index ? { ...current, content: html } : current))} />
    </details>)}
  </FormSection>;
}
