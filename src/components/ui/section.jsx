import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

/**
 * Section 컴포넌트 (넓은 여백의 가운데 정렬 구역)
 *
 * Props:
 * @param {node} children - 구역 본문 (children) [Required]
 * @param {string} eyebrow - 제목 위 작은 영문 라벨 [Optional, 기본값: '']
 * @param {string} title - 구역 제목 [Optional, 기본값: '']
 * @param {string} description - 구역 설명 [Optional, 기본값: '']
 * @param {string} background - 배경색 [Optional, 기본값: 'background.default']
 * @param {boolean} isPageTitle - 제목을 페이지 대표 제목(h1)으로 표시 [Optional, 기본값: false]
 * @param {string} anchorId - 바로가기용 id [Optional]
 *
 * Example usage:
 * <Section eyebrow='PRODUCTS' title='주요 제품'>내용</Section>
 */
function Section({ children, eyebrow = '', title = '', description = '', background = 'background.default', isPageTitle = false, anchorId }) {
  return (
    <Box component='section' id={ anchorId } sx={{ bgcolor: background, py: { xs: 7, md: 12 }, scrollMarginTop: 64 }}>
      <Container maxWidth='lg' sx={{ px: { xs: 2, md: 3 } }}>
        { title && (
          <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 7 } }}>
            <Typography variant='overline' component='p' sx={{ color: 'text.secondary', letterSpacing: '0.24em' }}>
              { eyebrow }
            </Typography>
            <Typography variant='h2' component={ isPageTitle ? 'h1' : 'h2' } sx={{ fontSize: { xs: '1.65rem', md: '2.4rem' }, mb: 2 }}>
              { title }
            </Typography>
            <Typography sx={{ color: 'text.secondary', maxWidth: 640, mx: 'auto' }}>{ description }</Typography>
          </Box>
        ) }
        { children }
      </Container>
    </Box>
  );
}

export default Section;
