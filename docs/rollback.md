# 롤백 기록

| 날짜 | 태그 | 가리키는 커밋 | 무엇 이전 상태인가 |
|---|---|---|---|
| 2026-11-06 | `rollback/pre-cards-2026-11-06` | 14f88f4 | 제품별 변화를 세로 타임라인·카드 정보로 바꾸기 전 (3열 가로 흐름) |

## 되돌리는 방법

main을 강제로 덮어쓰지 않고, 되돌리는 커밋을 새로 만들어 배포해요.

```bash
git fetch --tags
git revert --no-edit -m 1 <되돌릴 병합 커밋>
git push origin main
```

병합 커밋은 `git log --merges --oneline`에서 찾아요. 급할 때는 Vercel 대시보드에서 태그 시점의 배포를 다시 Production으로 올릴 수 있어요(Instant Rollback).
