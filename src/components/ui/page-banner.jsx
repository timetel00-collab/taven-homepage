import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { imageUrl } from '../../utils/asset-url.js';

/**
 * PageBanner 컴포넌트 (페이지 상단 대형 이미지와 제목)
 *
 * Props:
 * @param {string} image - public/images 의 이미지 이름 [Required]
 * @param {string} title - 페이지 제목 [Required]
 * @param {string} description - 짧은 설명 [Required]
 *
 * Example usage:
 * <PageBanner image='hero' title='Spaces' description='공간 제안' />
 */
function PageBanner({ image, title, description }) {
  return (
    <Box
      sx={{
        minHeight: { xs: 280, md: 400 },
        display: 'flex',
        alignItems: 'flex-end',
        color: 'common.white',
        backgroundImage: `linear-gradient(rgba(24,35,47,0.3), rgba(24,35,47,0.78)), url("${imageUrl(image)}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <Container maxWidth='lg' sx={{ px: { xs: 2, md: 3 }, py: { xs: 4, md: 7 } }}>
        <Typography variant='h1' sx={{ fontSize: { xs: '2rem', md: '3rem' }, mb: 1 }}>{ title }</Typography>
        <Typography sx={{ maxWidth: 560 }}>{ description }</Typography>
      </Container>
    </Box>
  );
}

export default PageBanner;
