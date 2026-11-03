import type { SourceStatus } from './types.ts';
export function collectionAlerts(statuses: Record<string, SourceStatus>, names: Record<string, string>, now: string) {
  return Object.entries(names).flatMap(([id, name]) => {
    const status = statuses[id];
    if (!status) return [{id, name, message: '수집 기록이 없습니다.'}];
    if (!status.ok) return [{id, name, message: '최근 수집에 실패했습니다. 이전 자료가 표시될 수 있습니다.'}];
    if (!status.lastSuccess || !Number.isFinite(Date.parse(status.lastSuccess)) || Date.parse(now)-Date.parse(status.lastSuccess)>30*60*60*1000) return [{id, name, message: '마지막 성공 수집 후 30시간 이상 지났거나 성공 시각을 확인할 수 없습니다.'}];
    return [];
  });
}
