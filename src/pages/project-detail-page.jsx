import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Link, useParams } from 'react-router-dom';
import PageMeta from '../components/common/page-meta.jsx';
import ProductBadges from '../components/projects/product-badges.jsx';
import ProjectActions from '../components/projects/project-actions.jsx';
import ProjectGallery from '../components/projects/project-gallery.jsx';
import ProjectLoadState from '../components/projects/project-load-state.jsx';
import Section from '../components/ui/section.jsx';
import useProjects from '../hooks/use-projects.js';
import { projectMeta } from '../utils/projects.js';
import NotFoundPage from './not-found-page.jsx';

function ProjectDetailPage() {
  const { projectId } = useParams();
  const { status, projects, retry } = useProjects();

  if (status !== 'ready') return <ProjectLoadState status={ status } onRetry={ retry } />;

  const project = projects.find((item) => String(item.id) === projectId);
  if (!project) return <NotFoundPage />;

  const images = project.images.length > 0 ? project.images : [project.thumbnail_url];

  return (
    <Box className='page-fade'>
      <PageMeta title={ project.title } description={ project.description } />
      <Section>
        <Button component={ Link } to='/projects' color='inherit' sx={{ mb: 2, px: 0 }}>← 프로젝트 목록</Button>
        <ProjectGallery key={ project.id } images={ images } title={ project.title } isSample={ project.is_sample } />
        <Box sx={{ maxWidth: 720, mt: { xs: 4, md: 8 } }}>
          <Typography variant='body2' sx={{ color: 'text.secondary', mb: 1 }}>{ projectMeta(project) }</Typography>
          <Typography variant='h1' sx={{ fontSize: { xs: '1.75rem', md: '2.6rem' }, mb: 2 }}>{ project.title }</Typography>
          <Typography sx={{ mb: 4 }}>{ project.description }</Typography>
          <Typography variant='subtitle2' component='h2' sx={{ mb: 1 }}>납품 품목</Typography>
          <ProductBadges products={ project.products } />
          { project.is_sample && (
            <Typography variant='caption' component='p' sx={{ color: 'text.secondary', mt: 2 }}>
              실제 시공 사례가 아닌 구성 예시이며, 사진은 연출용 스톡 이미지입니다.
            </Typography>
          ) }
          <Box sx={{ mt: 4 }}>
            <ProjectActions project={ project } hasDetailButton={ false } />
          </Box>
        </Box>
      </Section>
    </Box>
  );
}

export default ProjectDetailPage;
