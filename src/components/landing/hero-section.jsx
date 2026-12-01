import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';
import { imageUrl } from '../../utils/asset-url.js';

/** 메인 비주얼과 제품 탐색 버튼 */
function HeroSection() {
  return (
    <Box
      sx={{
        minHeight: { xs: 'max(480px, calc(100svh - 128px))', md: 'calc(100svh - 64px)' },
        display: 'flex',
        alignItems: 'center',
        textAlign: 'center',
        color: 'common.white',
        backgroundImage: `linear-gradient(rgba(24,35,47,0.45), rgba(24,35,47,0.6)), url("${imageUrl('hero')}")`,
        backgroundSize: 'cover',
        /** 좁은 화면에서는 왼쪽 의자가 보이도록 위치 조정 */
        backgroundPosition: { xs: '12% center', md: 'center' },
      }}
    >
      <Container maxWidth='md' sx={{ px: { xs: 2, md: 3 }, py: 4 }}>
        {/* pl 은 마지막 글자 뒤의 자간만큼 보정해 시각적으로 정중앙에 배치 */}
        <Typography
          variant='h1'
          sx={{ fontSize: { xs: '3.5rem', md: '7rem' }, letterSpacing: '0.24em', pl: '0.24em', mb: 2 }}
        >
          TAVEN
        </Typography>
        <Typography sx={{ fontSize: { xs: '1rem', md: '1.2rem' }, mb: 0.5 }}>
          공간의 기준을 세우다.
        </Typography>
        <Typography sx={{ fontSize: { xs: '0.85rem', md: '1rem' }, letterSpacing: '0.06em', mb: 5 }}>
          Furniture for spaces that matter.
        </Typography>
        <Button component={ Link } to='/products' variant='contained' color='secondary' size='large'>
          제품 둘러보기
        </Button>
      </Container>
    </Box>
  );
}

export default HeroSection;
