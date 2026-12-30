export interface MockAccessLog { id: string; date: string; user: string; ip: string; system: string; query: string }
export const mockAccessLogs: MockAccessLog[] = Array.from({ length: 360 }, (_, index) => {
  const year = 2024 + index % 3; const month = 1 + Math.floor(index / 3) % 12; const day = 1 + Math.floor(index / 36) % 27; const hour = index % 24;
  return { id: `log-${index + 1}`, date: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')} ${String(hour).padStart(2, '0')}:00`, user: `가상 사용자 ${index % 12 + 1}`, ip: `192.0.2.${index % 200 + 1}`, system: ['인트라넷', '학생관리', '홈페이지'][index % 3], query: index % 5 === 0 ? '훈련과정' : '' };
});
