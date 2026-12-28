import { AttendanceCheck } from '@/components/common/AttendanceCheck';
import { ServiceInfo } from '@/components/common/ServiceInfo';

export function Overview() {
  return <section className="overview-grid"><ServiceInfo /><AttendanceCheck /></section>;
}
