import { admissionStatuses, type AdmissionRecord } from '@/types/admission';
const key='daewoohrd-admissions-v1';
export function seedAdmissions(courseIds:string[]):AdmissionRecord[]{
  const first=['하늘','바다','이슬','나래','별','푸른','새봄','가온'];
  return Array.from({length:96},(_,i)=>({id:`admission-${i+1}`,courseId:courseIds[i%courseIds.length]??'',name:`김${first[i%first.length]}${Math.floor(i/8)+1}`,phone:`010-${String(2300+i).padStart(4,'0')}-${String(4100+i).padStart(4,'0')}`,birthDate:`19${85+i%15}-0${1+i%9}-${String(1+i%27).padStart(2,'0')}`,company:i%3?'':`가상기업 ${i%8+1}`,businessNumber:i%3?'':`000-00-${String(10000+i).slice(-5)}`,companyPhone:i%3?'':`02-000-${String(1000+i)}`,appliedAt:`${2025+i%3}-${String(1+i%12).padStart(2,'0')}-${String(1+i%27).padStart(2,'0')}`,status:admissionStatuses[i%8],memo:''}));
}
export function readAdmissions(courseIds:string[]):AdmissionRecord[]{try{const raw=localStorage.getItem(key);if(raw){const parsed=JSON.parse(raw);if(Array.isArray(parsed))return parsed}}catch{}return seedAdmissions(courseIds)}
export function writeAdmissions(records:AdmissionRecord[]){localStorage.setItem(key,JSON.stringify(records));window.dispatchEvent(new Event('admissions-changed'))}
export function csvDownload(name:string,rows:(string|number)[][]){const csv='\ufeff'+rows.map(row=>row.map(value=>'"'+String(value).replaceAll('"','""')+'"').join(',')).join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();URL.revokeObjectURL(url)}
