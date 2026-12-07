/** 화면 모드를 저장하는 localStorage 키 */
export const THEME_KEY = 'theme';

/** 그리기 전에 화면 모드를 정하는 첫 스크립트 (layout.tsx가 nonce를 붙여 head에 넣음).
 *  사용자가 고른 값 → 없으면 기기 설정. 깜빡임 없이 첫 화면부터 맞는 색으로 그리기 위함. */
export const THEME_SCRIPT = `(function(){var t;try{t=localStorage.getItem('${THEME_KEY}')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.dataset.theme=t})()`;
