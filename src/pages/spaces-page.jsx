import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';
import PageMeta from '../components/common/page-meta.jsx';
import PageBanner from '../components/ui/page-banner.jsx';
import SpaceBlock from '../components/ui/space-block.jsx';
import { spaces } from '../utils/spaces.js';

function SpacesPage() {
  return (
    <>
      <PageMeta title='공간 제안' description='대표실, 회의실, 업무공간, 라운지를 위한 TAVEN 공간별 가구 제안' />
      <PageBanner image='space-executive' title='공간 제안' description='가구와 공간이 어우러지는 장면을 만나보세요.' />
      <Container maxWidth='lg' sx={{ px: { xs: 2, md: 3 }, pt: 3 }}>
        <Box component='nav' aria-label='공간 바로가기' sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          { spaces.map((space) => (
            <Chip key={ space.id } component={ Link } to={ `#${space.id}` } label={ space.name } variant='outlined' clickable />
          )) }
        </Box>
        <Typography variant='body2' sx={{ color: 'text.secondary', mt: 2 }}>
          실제 납품 사례는 준비 중입니다. 아래 내용은 공간 구성 예시입니다.
        </Typography>
      </Container>
      { spaces.map((space, index) => (
        <SpaceBlock key={ space.id } space={ space } isAlternate={ index % 2 === 1 } />
      )) }
    </>
  );
}

export default SpacesPage;
