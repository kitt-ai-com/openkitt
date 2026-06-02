/**
 * ─────────────────────────────────────────────────────────────
 *  나만의 사이트 브랜드 설정 — 여기 4~5개 값만 바꾸면 전체가 바뀝니다.
 * ─────────────────────────────────────────────────────────────
 *  - name        : 사이드바/타이틀에 보이는 풀네임
 *  - short       : 좌측 상단 로고 자리 (대문자 권장)
 *  - logoEmoji   : 로고 이모지 (이미지 로고로 교체 가능 — logoSrc 참고)
 *  - accent      : 메인 강조색(HEX). 이 값만 바꾸면 버튼/탭/슬라이더/테두리 전부 바뀜
 *  - accentRgb   : accent 와 같은 색의 "R,G,B" (반투명 테두리/글로우용)
 *
 *  주의: 9개 Space(subject…community)의 의미색은 의도적으로 분리되어
 *  여기서 바꾸지 않습니다 (GraphView/RightPanel/FileExplorer 의 SPACE 맵).
 */
export const brand = {
  name: 'kitt.ai.kr',
  short: 'KITT.AI',
  title: 'kitt.ai.kr — Knowledge Graph',
  description: 'kitt.ai.kr — 지식을 온톨로지로 구조화하고 시각화·질의하는 워크스페이스',
  logoEmoji: '🧠',
  // logoSrc: '/logo.png',   // public/logo.png 두고 이 줄을 켜면 이모지 대신 이미지 사용
  accent: '#f8c537',         // ← 브랜드 색 (예: '#4f9dde' 로 바꾸면 블루 테마)
  accentDim: '#c9a02a',
  accentRgb: '248,197,55',
}

/** layout.tsx 에서 :root 변수로 주입 → 전 컴포넌트 강조색 일괄 적용 */
export const brandCssVars = `
  --gold: ${brand.accent};
  --gold-dim: ${brand.accentDim};
  --gold-rgb: ${brand.accentRgb};
  --gold-glow: rgba(${brand.accentRgb}, 0.15);
  --gold-border: rgba(${brand.accentRgb}, 0.35);
`
