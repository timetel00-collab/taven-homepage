import { useEffect, useRef } from 'react';

/** 데스크톱에서만 스크롤에 따라 이미지를 천천히 이동. 동작 줄이기 설정 시 사용하지 않음 */
function useParallax(strength = 40) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const media = window.matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)');
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!media.matches) {
        node.style.transform = '';
        return;
      }
      const rect = node.parentElement.getBoundingClientRect();
      /** 화면 중앙 기준 위치를 -1 ~ 1 범위로 변환 */
      const range = (window.innerHeight + rect.height) / 2;
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) / range;
      const clamped = Math.max(-1, Math.min(1, offset));
      node.style.transform = `translate3d(0, ${(-clamped * strength).toFixed(1)}px, 0)`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [strength]);

  return ref;
}

export default useParallax;
