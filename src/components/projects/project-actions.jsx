import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import { Link } from 'react-router-dom';

/** 누를 때 살짝 줄어드는 버튼 피드백 */
const pressSx = { transition: 'transform 0.15s ease', '&:active': { transform: 'scale(0.96)' } };

/**
 * ProjectActions 컴포넌트 (상세 보기, 상담 문의, Live Demo 버튼)
 *
 * Props:
 * @param {object} project - 프로젝트 데이터 [Required]
 * @param {boolean} hasDetailButton - View Details 버튼 표시 [Optional, 기본값: true]
 *
 * Example usage:
 * <ProjectActions project={ project } />
 */
function ProjectActions({ project, hasDetailButton = true }) {
  const [isOpening, setIsOpening] = useState(false);

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
      { hasDetailButton && (
        <Button
          component={ Link }
          to={ `/projects/${project.id}` }
          variant='contained'
          onClick={ () => setIsOpening(true) }
          endIcon={ isOpening ? <CircularProgress size={ 14 } color='inherit' /> : null }
          sx={ pressSx }
        >
          View Details
        </Button>
      ) }
      <Button
        component={ Link }
        to='/contact?type=space'
        state={{ subject: project.title }}
        variant='outlined'
        color='inherit'
        sx={ pressSx }
      >
        상담 문의
      </Button>
      { project.live_demo_url && (
        <Button
          href={ project.live_demo_url }
          target='_blank'
          rel='noopener noreferrer'
          color='inherit'
          sx={ pressSx }
        >
          Live Demo
        </Button>
      ) }
    </Box>
  );
}

export default ProjectActions;
