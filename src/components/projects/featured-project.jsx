import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';
import useParallax from '../../hooks/use-parallax.js';
import { projectImageUrl, projectMeta } from '../../utils/projects.js';
import ProductBadges from './product-badges.jsx';
import ProjectActions from './project-actions.jsx';
import Reveal from './reveal.jsx';
import SampleLabel from './sample-label.jsx';

/**
 * FeaturedProject 컴포넌트 (대형 대표 프로젝트, 비대칭 배치)
 *
 * Props:
 * @param {object} project - 대표 프로젝트 데이터 [Required]
 *
 * Example usage:
 * <FeaturedProject project={ projects[0] } />
 */
function FeaturedProject({ project }) {
  const imageRef = useParallax(24);

  return (
    <Box component='section' aria-label='대표 프로젝트' sx={{ py: { xs: 7, md: 14 } }}>
      <Container maxWidth='xl' sx={{ px: { xs: 2, md: 6 } }}>
        <Reveal>
          <Typography
            variant='overline'
            component='p'
            sx={{ color: 'text.secondary', letterSpacing: '0.24em', mb: 2 }}
          >
            FEATURED
          </Typography>
          {/* 이미지는 왼쪽으로 넓게, 설명 상자는 오른쪽 아래에 겹쳐 배치 */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(12, minmax(0, 1fr))' },
            }}
          >
            <Box
              component={ Link }
              to={ `/projects/${project.id}` }
              sx={{
                position: 'relative',
                display: 'block',
                overflow: 'hidden',
                aspectRatio: '16 / 9',
                gridColumn: { md: '1 / 11' },
                gridRow: { md: 1 },
                alignSelf: 'start',
              }}
            >
              { project.is_sample && <SampleLabel /> }
              <Box
                ref={ imageRef }
                component='img'
                src={ projectImageUrl(project.featured_image_url ?? project.thumbnail_url) }
                alt={ `${project.title} 대표 이미지` }
                sx={{
                  position: 'absolute',
                  top: { xs: 0, md: -24 },
                  left: 0,
                  width: '100%',
                  height: { xs: '100%', md: 'calc(100% + 48px)' },
                  objectFit: 'cover',
                }}
              />
            </Box>
            <Box
              sx={{
                gridColumn: { md: '8 / 13' },
                gridRow: { md: 1 },
                alignSelf: 'end',
                position: 'relative',
                bgcolor: 'background.paper',
                p: { xs: 0, md: 5 },
                pt: { xs: 3, md: 5 },
                mt: { md: '36%' },
              }}
            >
              <Typography variant='caption' component='p' sx={{ color: 'text.secondary', mb: 1 }}>
                { projectMeta(project) }
              </Typography>
              <Typography variant='h2' sx={{ fontSize: { xs: '1.6rem', md: '2.3rem' }, mb: 2 }}>
                { project.title }
              </Typography>
              <Typography sx={{ color: 'text.secondary', mb: 3 }}>{ project.description }</Typography>
              <Box sx={{ mb: 3 }}>
                <ProductBadges products={ project.products } />
              </Box>
              <ProjectActions project={ project } />
            </Box>
          </Box>
        </Reveal>
      </Container>
    </Box>
  );
}

export default FeaturedProject;
