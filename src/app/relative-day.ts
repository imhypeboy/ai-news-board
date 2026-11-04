/** 'YYYY-MM-DD' 두 날짜(KST)의 차이를 '오늘 · 어제 · N일 전 · MM.DD'로 */
export function relativeDay(date: string, today: string): string {
  const days = Math.round((Date.parse(today + 'T00:00:00Z') - Date.parse(date + 'T00:00:00Z')) / 864e5);
  if (days <= 0) return '오늘';
  if (days === 1) return '어제';
  if (days < 30) return `${days}일 전`;
  return date.slice(5).replace('-', '.');
}
