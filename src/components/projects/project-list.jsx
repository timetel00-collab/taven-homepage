import { useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import useSwipe from '../../hooks/use-swipe.js';
import { projectCategories } from '../../utils/projects.js';
import Section from '../ui/section.jsx';
import ProjectCard from './project-card.jsx';
import ProjectFilter from './project-filter.jsx';
import Reveal from './reveal.jsx';

/**
 * ProjectList 컴포넌트 (필터와 3·2·1열 목록, 좌우 스와이프로 유형 전환)
 *
 * Props:
 * @param {array} projects - 프로젝트 목록 [Required]
 *
 * Example usage:
 * <ProjectList projects={ projects } />
 */
function ProjectList({ projects }) {
  const [category, setCategory] = useState('ALL');
  const visible = category === 'ALL'
    ? projects
    : projects.filter((project) => project.category === category);

  const swipeHandlers = useSwipe((step) => {
    const next = projectCategories[projectCategories.indexOf(category) + step];
    if (next) setCategory(next);
  });

  return (
    <Section anchorId='project-list' eyebrow='PORTFOLIO' title='프로젝트' background='warmGray'>
      <ProjectFilter selected={ category } onSelect={ setCategory } />
      <Box { ...swipeHandlers } sx={{ mt: { xs: 4, md: 6 }, minHeight: 240, touchAction: 'pan-y' }}>
        {/* key 를 바꿔 유형 전환 시 Fade 효과를 다시 실행 */}
        <Box key={ category } className='page-fade' aria-live='polite'>
          { visible.length === 0 ? (
            <Typography sx={{ textAlign: 'center', color: 'text.secondary', py: 8 }}>
              해당 유형의 프로젝트는 준비 중입니다.
            </Typography>
          ) : (
            <Grid container spacing={{ xs: 3, md: 4 }}>
              { visible.map((project, index) => (
                <Grid key={ project.id } size={{ xs: 12, sm: 6, md: 4 }}>
                  <Reveal delay={ (index % 3) * 120 }>
                    <ProjectCard project={ project } />
                  </Reveal>
                </Grid>
              )) }
            </Grid>
          ) }
        </Box>
      </Box>
    </Section>
  );
}

export default ProjectList;
