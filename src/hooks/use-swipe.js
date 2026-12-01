import { useRef } from 'react';

/** 가로 스와이프 감지. 세로 스크롤과 구분하기 위해 가로 이동이 더 클 때만 실행 */
function useSwipe(onSwipe) {
  const start = useRef(null);

  return {
    onTouchStart: (event) => {
      const { clientX, clientY } = event.touches[0];
      start.current = event.touches.length === 1 ? { x: clientX, y: clientY } : null;
    },
    onTouchEnd: (event) => {
      if (!start.current) return;
      const dx = event.changedTouches[0].clientX - start.current.x;
      const dy = event.changedTouches[0].clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) onSwipe(dx < 0 ? 1 : -1);
    },
  };
}

export default useSwipe;
