export type AdmissionStatus = '가접수' | '접수' | '면접' | '합격' | '불합격' | '취소' | '후보' | '대기';
export const admissionStatuses: AdmissionStatus[] = ['가접수','접수','면접','합격','불합격','취소','후보','대기'];
export interface AdmissionRecord { id:string; courseId:string; name:string; phone:string; birthDate:string; company:string; businessNumber:string; companyPhone:string; appliedAt:string; status:AdmissionStatus; memo:string }
