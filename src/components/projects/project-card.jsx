import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';
import { projectImageUrl, projectMeta } from '../../utils/projects.js';
import ProductBadges from './product-badges.jsx';
import ProjectActions from './project-actions.jsx';
import SampleLabel from './sample-label.jsx';

/**
 * ProjectCard 컴포넌트 (4:3 썸네일 카드)
 *
 * Props:
 * @param {object} project - 프로젝트 데이터 [Required]
 *
 * Example usage:
 * <ProjectCard project={ project } />
 */
function ProjectCard({ project }) {
  return (
    <Box
      component='article'
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper',
        transition: 'transform 0.35s ease, box-shadow 0.35s ease',
        '& img': { transition: 'transform 0.7s ease' },
        /** 마우스가 있는 기기에서만 확대·그림자·이동 */
        '@media (hover: hover)': {
          '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 20px 40px rgba(24,35,47,0.16)' },
          '&:hover img': { transform: 'scale(1.05)' },
        },
        '@media (prefers-reduced-motion: reduce)': { '&, & img': { transition: 'none' } },
      }}
    >
      <Box
        component={ Link }
        to={ `/projects/${project.id}` }
        sx={{
          position: 'relative',
          display: 'block',
          overflow: 'hidden',
          aspectRatio: '4 / 3',
          '&:active': { opacity: 0.8 },
        }}
      >
        { project.is_sample && <SampleLabel /> }
        <Box
          component='img'
          src={ projectImageUrl(project.thumbnail_url) }
          alt={ `${project.title} 썸네일` }
          loading='lazy'
          sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, gap: 1.5, p: { xs: 2, md: 3 } }}>
        <Typography variant='caption' component='p' sx={{ color: 'text.secondary' }}>
          { projectMeta(project) }
        </Typography>
        <Typography variant='h6' component='h3'>{ project.title }</Typography>
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>{ project.description }</Typography>
        <ProductBadges products={ project.products } />
        <Box sx={{ mt: 'auto', pt: 1 }}>
          <ProjectActions project={ project } />
        </Box>
      </Box>
    </Box>
  );
}

export default ProjectCard;
