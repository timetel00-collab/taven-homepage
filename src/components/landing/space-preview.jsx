import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';
import { imageUrl } from '../../utils/asset-url.js';
import { spaces } from '../../utils/spaces.js';
import Section from '../ui/section.jsx';

/** 메인 페이지의 공간별 가구 제안 */
function SpacePreview() {
  return (
    <Section eyebrow='SPACES' title='공간별 제안' description='원하는 공간을 선택해 어울리는 구성을 살펴보세요.' background='warmGray'>
      <Grid container spacing={ 2 }>
        { spaces.map((space) => (
          <Grid key={ space.id } size={{ xs: 12, md: 6 }}>
            <Box
              component={ Link }
              to={ `/spaces#${space.id}` }
              sx={{
                display: 'flex',
                alignItems: 'flex-end',
                aspectRatio: { xs: '4 / 3', md: '3 / 2' },
                p: 3,
                color: 'common.white',
                textDecoration: 'none',
                backgroundImage: `linear-gradient(transparent 45%, rgba(24,35,47,0.85)), url("${imageUrl(space.image)}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <Box>
                <Typography variant='h5' component='h3'>{ space.name }</Typography>
                <Typography variant='body2'>{ space.headline }</Typography>
              </Box>
            </Box>
          </Grid>
        )) }
      </Grid>
    </Section>
  );
}

export default SpacePreview;
