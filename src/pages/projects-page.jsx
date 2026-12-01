import PageMeta from '../components/common/page-meta.jsx';
import FeaturedProject from '../components/projects/featured-project.jsx';
import ProjectList from '../components/projects/project-list.jsx';
import ProjectLoadState from '../components/projects/project-load-state.jsx';
import ProjectsHero from '../components/projects/projects-hero.jsx';
import ConsultBanner from '../components/ui/consult-banner.jsx';
import useProjects from '../hooks/use-projects.js';

function ProjectsPage() {
  const { status, projects, retry } = useProjects();
  const featured = projects.find((project) => project.is_featured);

  return (
    <>
      <PageMeta title='프로젝트' description='TAVEN의 사무공간, 회의실, 기관 가구 구성 프로젝트' />
      <ProjectsHero />
      { status !== 'ready' ? (
        <div id='project-list'>
          <ProjectLoadState status={ status } onRetry={ retry } />
        </div>
      ) : (
        <>
          { featured && <FeaturedProject project={ featured } /> }
          <ProjectList projects={ projects } />
        </>
      ) }
      <ConsultBanner title='다음 프로젝트를 함께 설계합니다' buttonLabel='상담 문의하기' type='space' />
    </>
  );
}

export default ProjectsPage;
