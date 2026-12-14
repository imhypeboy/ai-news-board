/** 위치는 카드 간격 단위로 계산해 화면 크기가 바뀌어도 같은 지점을 유지합니다. */
export function wrap(position: number, count: number) {
  return ((position % count) + count) % count;
}

export function nextStop(position: number, direction: number) {
  return direction > 0 ? Math.floor(position + 0.01) + 1 : Math.ceil(position - 0.01) - 1;
}
