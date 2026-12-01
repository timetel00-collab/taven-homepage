import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import useParallax from '../../hooks/use-parallax.js';
import { imageUrl } from '../../utils/asset-url.js';

/** Projects 첫 화면 (풀스크린 Hero) */
function ProjectsHero() {
  const imageRef = useParallax(60);

  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: { xs: 'max(440px, calc(100svh - 128px))', md: 'calc(100svh - 64px)' },
        display: 'flex',
        alignItems: 'flex-end',
        color: 'common.white',
        bgcolor: 'primary.main',
      }}
    >
      <Box
        ref={ imageRef }
        aria-hidden='true'
        sx={{
          position: 'absolute',
          top: -60,
          bottom: -60,
          left: 0,
          right: 0,
          backgroundImage: `url("${imageUrl('space-lounge')}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <Box
        aria-hidden='true'
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(rgba(24,35,47,0.25), rgba(24,35,47,0.82))',
        }}
      />
      <Container maxWidth='xl' sx={{ position: 'relative', px: { xs: 2, md: 6 }, py: { xs: 5, md: 10 } }}>
        <Typography variant='overline' component='p' sx={{ letterSpacing: '0.3em', mb: 2 }}>
          TAVEN PROJECTS
        </Typography>
        <Typography variant='h1' sx={{ fontSize: { xs: '2.2rem', md: '4.4rem' }, mb: 3 }}>
          공간의 격을
          <br />
          완성하는 가구
        </Typography>
        <Typography sx={{ maxWidth: 520, mb: 4 }}>
          업무공간부터 기관까지, 공간의 목적에 맞춘 TAVEN의 가구 구성을 살펴보세요.
        </Typography>
        <Button
          variant='contained'
          color='secondary'
          size='large'
          onClick={ () => document.getElementById('project-list')?.scrollIntoView({ behavior: 'smooth' }) }
        >
          프로젝트 보기
        </Button>
      </Container>
    </Box>
  );
}

export default ProjectsHero;
