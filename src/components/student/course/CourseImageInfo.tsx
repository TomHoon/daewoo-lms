'use client';

import { Plus, Trash2 } from 'lucide-react';
import { FormField } from '@/components/common/FormField';
import { FormSection } from '@/components/common/FormSection';
import { ImageUpload } from '@/components/common/ImageUpload';
import type { useCourseForm } from '@/hooks/useCourseForm';

type Form = ReturnType<typeof useCourseForm>;

export function CourseImageInfo({ form }: { form: Form }) {
  return <FormSection id="images" title="추가 이미지 첨부" description="대표이미지와 별도로 여러 이미지를 등록할 수 있습니다.">
    <FormField id="additionalImages" label="이미지 업로드 영역" full error={form.errors.additionalImages}>
      <div className="image-group-list">{form.imageGroups.map((group, index) => <div className="image-group" key={group.id}>
        <div className="image-group-heading"><strong>업로드 영역 {index + 1}</strong><button className="btn secondary" type="button" onClick={() => form.removeImageGroup(group.id)}><Trash2 size={15} /> 영역 삭제</button></div>
        <ImageUpload id={`additionalImages-${group.id}`} images={group.images} multiple emptyLabel="추가 이미지를 선택하세요" onFiles={files => form.addExtraImages(group.id, files)} onRemove={id => form.removeExtraImage(group.id, id)} />
      </div>)}</div>
      <button id="additionalImages" className="btn secondary add-image-group" type="button" onClick={form.addImageGroup}><Plus size={17} /> 이미지 업로드 영역 추가</button>
    </FormField>
  </FormSection>;
}
