import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { imageUrl } from '../../utils/asset-url.js';
import Section from '../ui/section.jsx';

/** 브랜드 소개 (홈과 Brand 페이지에서 함께 사용) */
function BrandStory() {
  return (
    <Section anchorId='brand' background='background.default'>
      <Grid container spacing={{ xs: 4, md: 8 }} sx={{ alignItems: 'center' }}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Box
            component='img'
            src={ imageUrl('space-lounge') }
            alt='라운지 공간 예시 이미지'
            loading='lazy'
            sx={{ width: '100%', display: 'block' }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography variant='overline' component='p' sx={{ letterSpacing: '0.24em', color: 'text.secondary' }}>
            BRAND
          </Typography>
          <Typography variant='h2' sx={{ fontSize: { xs: '1.65rem', md: '2.2rem' }, mb: 3 }}>
            머무는 시간까지 생각합니다
          </Typography>
          <Typography sx={{ color: 'text.secondary' }}>
            TAVEN은 가구 하나가 아니라 그 가구가 놓이는 공간 전체를 바라봅니다. 절제된 형태와 편안한 사용감으로
            일하는 사람과 방문하는 사람 모두에게 좋은 인상을 남기는 환경을 지향합니다.
          </Typography>
        </Grid>
      </Grid>
    </Section>
  );
}

export default BrandStory;
