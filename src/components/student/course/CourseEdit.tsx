'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getCourse, saveCourse } from '@/services/courseService';
import type { CourseRecord } from '@/types/courseCatalog';
import { initialCourseValues } from '@/hooks/useCourseForm';
import { CourseForm } from './CourseForm';

export function CourseEdit({ id }: { id: string }) {
  const [course, setCourse] = useState<CourseRecord | null | undefined>();
  useEffect(() => { setCourse(getCourse(id) ?? null); }, [id]);
  if (course === undefined) return <div className="card course-loading" aria-busy="true">과정 정보를 불러오는 중입니다…</div>;
  if (course === null) return <div className="card course-loading"><h1>과정을 찾을 수 없습니다</h1><Link className="btn primary" href="/student/course/list">과정목록으로</Link></div>;
  const values = course.formValues ?? { ...initialCourseValues(), occupationId: course.occupationId, programId: course.programId, status: course.status, campusId: course.campusId, trainingCode: course.trainingCode, courseName: course.courseName, courseCategory: course.courseCategory, recruitmentType: course.recruitmentType, startDate: course.startDate, endDate: course.endDate, capacity: course.capacity };
  return <CourseForm key={id} mode="edit" initialValues={values} onSave={payload => saveCourse(payload, id)} />;
}
