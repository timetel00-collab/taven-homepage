import { useCallback, useState } from 'react';

/** 요소가 화면에 들어오면 isVisible 을 true 로 변경 (스크롤 등장 효과) */
function useReveal() {
  const [isVisible, setIsVisible] = useState(() => !('IntersectionObserver' in window));

  const ref = useCallback((node) => {
    if (!node || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

export default useReveal;
