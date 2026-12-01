import { useEffect } from 'react';

/**
 * PageMeta 컴포넌트 (페이지별 SEO 제목·설명)
 *
 * Props:
 * @param {string} title - 페이지 제목 [Optional, 기본값: '']
 * @param {string} description - 검색 결과에 표시할 설명 [Required]
 *
 * Example usage:
 * <PageMeta title='제품' description='TAVEN 사무가구 목록' />
 */
function PageMeta({ title = '', description }) {
  useEffect(() => {
    document.title = title ? `${title} | TAVEN` : 'TAVEN | 프리미엄 사무가구';
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);

  return null;
}

export default PageMeta;
