import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** 페이지 이동 시 맨 위로, 주소에 #id 가 있으면 해당 위치로 스크롤 */
function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  return null;
}

export default ScrollManager;
