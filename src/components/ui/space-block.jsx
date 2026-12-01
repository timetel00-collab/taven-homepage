import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';
import { imageUrl } from '../../utils/asset-url.js';
import { findProduct } from '../../utils/products.js';
import Section from './section.jsx';

/**
 * SpaceBlock 컴포넌트 (공간 한 곳의 제안과 제품 구성)
 *
 * Props:
 * @param {object} space - 공간 데이터 [Required]
 * @param {boolean} isAlternate - 배경색 교차 여부 [Optional, 기본값: false]
 *
 * Example usage:
 * <SpaceBlock space={ spaces[0] } isAlternate />
 */
function SpaceBlock({ space, isAlternate = false }) {
  return (
    <Section anchorId={ space.id } background={ isAlternate ? 'warmGray' : 'background.default' }>
      <Box
        component='img'
        src={ imageUrl(space.image) }
        alt={ `${space.name} 구성 예시 이미지` }
        loading='lazy'
        sx={{ width: '100%', aspectRatio: { xs: '4 / 3', md: '2 / 1' }, objectFit: 'cover', display: 'block' }}
      />
      <Grid container spacing={{ xs: 3, md: 8 }} sx={{ mt: { xs: 1, md: 2 } }}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Typography variant='overline' component='p' sx={{ color: 'text.secondary' }}>
            { space.name } · 구성 예시
          </Typography>
          <Typography variant='h2' sx={{ fontSize: { xs: '1.5rem', md: '2rem' }, mb: 2 }}>
            { space.headline }
          </Typography>
          <Typography>{ space.description }</Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography variant='subtitle2' component='h3' sx={{ mb: 1 }}>구성 제품</Typography>
          { space.productIds.map(findProduct).map((product) => (
            <Button
              key={ product.id }
              component={ Link }
              to={ `/products/${product.id}` }
              color='inherit'
              fullWidth
              sx={{ justifyContent: 'space-between', px: 0, borderBottom: 1, borderColor: 'divider' }}
            >
              <span>{ product.name }</span>
              <span aria-hidden='true'>→</span>
            </Button>
          )) }
          <Button component={ Link } to={ `/contact?type=space&space=${space.id}` } variant='contained' sx={{ mt: 3 }}>
            { space.name } 공간 상담
          </Button>
        </Grid>
      </Grid>
    </Section>
  );
}

export default SpaceBlock;
