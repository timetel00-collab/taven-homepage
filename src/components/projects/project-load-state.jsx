import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

/**
 * ProjectLoadState 컴포넌트 (불러오는 중, 오류 안내)
 *
 * Props:
 * @param {string} status - loading | error [Required]
 * @param {function} onRetry - 다시 시도 [Required]
 *
 * Example usage:
 * <ProjectLoadState status='loading' onRetry={ retry } />
 */
function ProjectLoadState({ status, onRetry }) {
  return (
    <Box sx={{ minHeight: 320, display: 'flex', alignItems: 'center', justifyContent: 'center', px: 2, py: 6 }}>
      { status === 'loading' ? (
        <CircularProgress aria-label='프로젝트를 불러오는 중' />
      ) : (
        <Alert severity='error' action={ <Button color='inherit' onClick={ onRetry }>다시 시도</Button> }>
          프로젝트를 불러오지 못했습니다.
        </Alert>
      ) }
    </Box>
  );
}

export default ProjectLoadState;
