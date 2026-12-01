import Box from '@mui/material/Box';
import useReveal from '../../hooks/use-reveal.js';

/**
 * Reveal 컴포넌트 (스크롤 시 아래에서 나타나는 효과, 모바일은 짧게)
 *
 * Props:
 * @param {node} children - 나타날 내용 (children) [Required]
 * @param {number} delay - 지연 시간(ms), 데스크톱 전용 [Optional, 기본값: 0]
 *
 * Example usage:
 * <Reveal delay={ 100 }>내용</Reveal>
 */
function Reveal({ children, delay = 0 }) {
  const { ref, isVisible } = useReveal();

  return (
    <Box
      ref={ ref }
      sx={{
        height: '100%',
        opacity: isVisible ? 1 : 0,
        transform: { xs: 'none', md: isVisible ? 'none' : 'translateY(32px)' },
        transition: {
          xs: 'opacity 0.3s ease',
          md: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
        },
        '@media (prefers-reduced-motion: reduce)': { opacity: 1, transform: 'none', transition: 'none' },
      }}
    >
      { children }
    </Box>
  );
}

export default Reveal;
