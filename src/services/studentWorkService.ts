import { studentModules, type StudentModule } from '@/config/studentModules';
export interface WorkRecord { id:string; values:Record<string,string>; createdAt:string }
const sharedSlug=(slug:string)=>slug==='job-offer-add'?'job-offers':slug==='job-seeker-add'?'job-seekers':slug;
const key=(slug:string)=>`daewoohrd-work-${sharedSlug(slug)}-v1`;
function mockValue(column:string,i:number,j:number,courseNames:string[]):string{
 const date=`2026-${String(1+i%12).padStart(2,'0')}-${String(1+i%27).padStart(2,'0')}`;
 if(column==='번호')return String(i+1);
 if(column.includes('과정'))return courseNames[i%courseNames.length]??'가상 교육과정';
 if(column.includes('일')||column.includes('날짜')||column.includes('기간'))return date;
 if(column.includes('금액')||column.includes('가격')||column.includes('급여')||column.includes('연봉'))return String((i+1)*250000);
 if(column.includes('연락처')||column.includes('휴대폰'))return `010-0000-${String(i+1).padStart(4,'0')}`;
 if(column.includes('이름')||column.includes('작성자')||column.includes('담당자')||column.includes('등록자')||column.includes('교직원'))return `가상 담당자 ${i%8+1}`;
 if(column.includes('구분'))return ['수입','지출'][i%2];
 if(column.includes('결제타입')||column.includes('결제방법'))return ['계좌이체','카드','현금'][i%3];
 if(column.includes('상태')||column.includes('완료여부'))return ['진행중','완료','대기'][i%3];
 if(column.includes('업체')||column.includes('회사'))return `가상 기업 ${i%6+1}`;
 if(column.includes('제목'))return ['교육 운영 안내','정기 점검 결과','업무 협조 요청','훈련 일정 공지'][i%4];
 if(column.includes('내용')||column.includes('설명')||column.includes('비고'))return `가상 업무 기록 ${i+1}`;
 if(column.includes('위치')||column.includes('주소'))return `교육관 ${i%3+1}층`;
 if(column.includes('인원')||column.includes('건수')||column.includes('조회')||column.includes('횟수'))return String((i+j)%30+1);
 if(column==='항목')return ['교육비','장비 구입','운영비','교재비'][i%4];
 return `${column} ${i+1}`;
}
export function seedWork(module:StudentModule,courseNames:string[]):WorkRecord[]{return Array.from({length:module.kind==='settings'?2:module.kind==='form'?0:24},(_,i)=>({id:`${module.slug}-${i+1}`,createdAt:`2026-${String(1+i%12).padStart(2,'0')}-${String(1+i%27).padStart(2,'0')}`,values:Object.fromEntries([...new Set([...module.columns,...(module.fields??[])])].map((column,j)=>[column,mockValue(column,i,j,courseNames)]))}))}

export function readWork(module:StudentModule,courseNames:string[]):WorkRecord[]{try{const saved=localStorage.getItem(key(module.slug));if(saved){const data=JSON.parse(saved);if(Array.isArray(data))return data}}catch{}const source=studentModules.find(item=>item.slug===sharedSlug(module.slug))??module;return seedWork(source,courseNames)}
export function writeWork(module:StudentModule,records:WorkRecord[]){localStorage.setItem(key(module.slug),JSON.stringify(records))}
export function downloadWork(module:StudentModule,records:WorkRecord[]){const csv='\ufeff'+[module.columns,...records.map(r=>module.columns.map(c=>r.values[c]??''))].map(row=>row.map(v=>'"'+v.replaceAll('"','""')+'"').join(',')).join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=`${url}`;a.download=`${module.slug}.csv`;a.click();URL.revokeObjectURL(url)}
