import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import { projectCategories } from '../../utils/projects.js';

/**
 * ProjectFilter 컴포넌트 (유형 선택. 좁은 화면에서는 줄바꿈으로 가로 스크롤 방지)
 *
 * Props:
 * @param {string} selected - 선택한 유형 [Required]
 * @param {function} onSelect - 유형 선택 시 실행 [Required]
 *
 * Example usage:
 * <ProjectFilter selected='ALL' onSelect={ setCategory } />
 */
function ProjectFilter({ selected, onSelect }) {
  return (
    <Box
      role='group'
      aria-label='프로젝트 유형'
      sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1 }}
    >
      { projectCategories.map((category) => (
        <Chip
          key={ category }
          label={ category }
          clickable
          color={ selected === category ? 'primary' : 'default' }
          variant={ selected === category ? 'filled' : 'outlined' }
          aria-pressed={ selected === category }
          onClick={ () => onSelect(category) }
          sx={{ transition: 'all 0.25s ease', '&:active': { transform: 'scale(0.95)' } }}
        />
      )) }
    </Box>
  );
}

export default ProjectFilter;
