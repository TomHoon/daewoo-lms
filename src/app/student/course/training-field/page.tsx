import type { Metadata } from 'next';
import { TrainingFieldSettings } from '@/components/student/course/TrainingFieldSettings';
export const metadata: Metadata = { title: 'DaewooHRD | 훈련분야설정' };
export default function TrainingFieldPage() { return <TrainingFieldSettings />; }
