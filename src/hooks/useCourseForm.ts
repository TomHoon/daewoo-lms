'use client';

import { useEffect, useRef, useState } from 'react';
import { requiredCourseFields } from '@/mocks/courseMock';
import { sanitizeCourseHtml } from '@/lib/sanitizeCourseHtml';
import type { CourseFormErrors, CourseFormValues, CourseSavePayload, ImageGroup, UploadedImage } from '@/types/course';

export const imageTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

export function initialCourseValues(): CourseFormValues {
  return {
    showBasicDescription: true, occupationId: '', programId: '', status: '임시등록', campusId: '',
    trainingCode: '', courseName: '', courseCategory: '', courseNameColor: '#000000', recruitmentType: '기간확정',
    startDate: '', endDate: '', tuitionFee: 0, tuitionVisibility: '숨김', governmentSupport: 0,
    personalCostDescription: '', allowanceType: '매달지급', allowanceAmount: 0, feeAllowanceDescription: '',
    classStartTime: '', classEndTime: '', dailyHours: null, classDays: null, capacity: null,
    weekdays: ['월', '화', '수', '목', '금'], location: '', leadTeacherId: '', teacherIds: [], hrdLink: '',
    customFields: Array.from({ length: 4 }, () => ({ name: '', value: '' })),
    contents: ['과정소개', '지원자격', '교육비/환급금액', '교육내용', '수료 후 진로', '관련자격증', '신청방법 및 제출서류', '', '', ''].map((title, sortOrder) => ({ title, content: '', sortOrder })),
  };
}

const fingerprint = (values: CourseFormValues, cover: UploadedImage | null, groups: ImageGroup[]) =>
  JSON.stringify(values) + (cover?.id ?? '') + groups.map(group => group.images.map(image => image.id).join(',')).join('|');

export function useCourseForm(initialValues: CourseFormValues = initialCourseValues()) {
  const [values, setValues] = useState<CourseFormValues>(() => initialValues);
  const [coverImage, setCoverImage] = useState<UploadedImage | null>(null);
  const [imageGroups, setImageGroups] = useState<ImageGroup[]>([{ id: 'initial', images: [] }]);
  const [errors, setErrors] = useState<CourseFormErrors>({});
  const [savedFingerprint, setSavedFingerprint] = useState(() => fingerprint(initialValues, null, [{ id: 'initial', images: [] }]));
  const previewUrls = useRef<Set<string>>(new Set());
  useEffect(() => () => { previewUrls.current.forEach(url => URL.revokeObjectURL(url)); }, []);

  function setField<K extends keyof CourseFormValues>(field: K, value: CourseFormValues[K]) {
    setValues(current => ({ ...current, [field]: value }));
    setErrors(current => { const next = { ...current }; delete next[field]; return next; });
  }

  function makeImage(file: File): UploadedImage {
    const previewUrl = URL.createObjectURL(file);
    previewUrls.current.add(previewUrl);
    return { id: crypto.randomUUID(), file, previewUrl };
  }
  function releaseImage(image: UploadedImage) {
    URL.revokeObjectURL(image.previewUrl);
    previewUrls.current.delete(image.previewUrl);
  }
  function setRepresentative(file: File) {
    if (!imageTypes.includes(file.type)) { setErrors(current => ({ ...current, representativeImage: 'JPG, PNG, WebP 또는 GIF 이미지만 선택할 수 있습니다.' })); return; }
    if (coverImage) releaseImage(coverImage);
    setCoverImage(makeImage(file));
    setErrors(current => { const next = { ...current }; delete next.representativeImage; return next; });
  }
  function removeRepresentative() { if (coverImage) releaseImage(coverImage); setCoverImage(null); }
  function addImageGroup() { setImageGroups(current => [...current, { id: crypto.randomUUID(), images: [] }]); }
  function removeImageGroup(id: string) {
    setImageGroups(current => { const group = current.find(item => item.id === id); group?.images.forEach(releaseImage); return current.filter(item => item.id !== id); });
  }
  function addExtraImages(id: string, files: File[]) {
    if (files.some(file => !imageTypes.includes(file.type))) { setErrors(current => ({ ...current, additionalImages: 'JPG, PNG, WebP 또는 GIF 이미지만 선택할 수 있습니다.' })); return; }
    const images = files.map(makeImage);
    setImageGroups(current => current.map(group => group.id === id ? { ...group, images: [...group.images, ...images] } : group));
    setErrors(current => { const next = { ...current }; delete next.additionalImages; return next; });
  }
  function removeExtraImage(groupId: string, imageId: string) {
    setImageGroups(current => current.map(group => {
      if (group.id !== groupId) return group;
      const image = group.images.find(item => item.id === imageId);
      if (image) releaseImage(image);
      return { ...group, images: group.images.filter(item => item.id !== imageId) };
    }));
  }

  function validate(): CourseFormErrors {
    const next: CourseFormErrors = {};
    for (const field of requiredCourseFields) {
      const value = values[field];
      if (typeof value === 'string' && !value.trim()) next[field] = '필수 입력 항목입니다.';
    }
    if (values.startDate && values.endDate && values.endDate < values.startDate) next.endDate = '교육 종료일은 시작일보다 빠를 수 없습니다.';
    if (values.classStartTime && values.classEndTime && values.classEndTime <= values.classStartTime) next.classEndTime = '수업 종료시간은 시작시간보다 늦어야 합니다.';
    for (const field of ['tuitionFee', 'governmentSupport', 'allowanceAmount', 'classDays', 'capacity'] as const) {
      const value = values[field];
      if (value !== null && (!Number.isFinite(value) || value < 0)) next[field] = '0 이상의 숫자를 입력해 주세요.';
    }
    if (values.dailyHours !== null && (!Number.isFinite(values.dailyHours) || values.dailyHours < 0)) next.dailyHours = '0 이상의 숫자를 입력해 주세요.';
    if (values.teacherIds.length > 10) next.teacherIds = '교사는 최대 10명까지 선택할 수 있습니다.';
    if (values.hrdLink.trim()) {
      try { const url = new URL(values.hrdLink); if (!['http:', 'https:'].includes(url.protocol)) next.hrdLink = 'http 또는 https URL을 입력해 주세요.'; }
      catch { next.hrdLink = '올바른 URL을 입력해 주세요.'; }
    }
    if (errors.representativeImage) next.representativeImage = errors.representativeImage;
    if (errors.additionalImages) next.additionalImages = errors.additionalImages;
    setErrors(next);
    return next;
  }

  async function save(saveHandler: (payload: CourseSavePayload) => Promise<unknown>) {
    const payload: CourseSavePayload = {
      ...values,
      contents: values.contents.map(item => ({ ...item, content: sanitizeCourseHtml(item.content) })),
      representativeImage: coverImage?.file ?? null,
      additionalImageGroups: imageGroups.map(group => group.images.map(image => image.file)),
    };
    await saveHandler(payload);
    setSavedFingerprint(fingerprint(values, coverImage, imageGroups));
    return payload;
  }

  return {
    values, setField, coverImage, imageGroups, errors, validate, save,
    isDirty: fingerprint(values, coverImage, imageGroups) !== savedFingerprint,
    setRepresentative, removeRepresentative, addImageGroup, removeImageGroup, addExtraImages, removeExtraImage,
  };
}
