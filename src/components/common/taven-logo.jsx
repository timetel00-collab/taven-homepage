import Box from '@mui/material/Box';
import { logoPath, logoViewBox } from '../../utils/logo-path.js';

/**
 * TavenLogo 컴포넌트 (벡터 워드마크. 글꼴 설치 여부와 관계없이 같은 모양, 색은 글자색을 따름)
 *
 * Props:
 * @param {object} sx - 크기·여백 스타일. height 또는 width 중 하나를 지정 [Optional, 기본값: { height: 20 }]
 *
 * Example usage:
 * <TavenLogo sx={{ height: 20 }} />
 */
function TavenLogo({ sx = { height: 20 } }) {
  return (
    <Box
      component='svg'
      viewBox={ logoViewBox }
      role='img'
      aria-label='TAVEN'
      sx={{ display: 'block', fill: 'currentColor', ...sx }}
    >
      <path d={ logoPath } />
    </Box>
  );
}

export default TavenLogo;
