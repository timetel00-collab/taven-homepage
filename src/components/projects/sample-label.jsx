import Box from '@mui/material/Box';

/** 실제 시공 사례가 아닌 항목에 붙이는 '구성 예시' 표시 (이미지 왼쪽 상단) */
function SampleLabel() {
  return (
    <Box
      component='span'
      sx={{
        position: 'absolute',
        top: 12,
        left: 12,
        zIndex: 1,
        px: 1.25,
        py: 0.5,
        fontSize: '0.75rem',
        color: 'common.white',
        bgcolor: 'rgba(24,35,47,0.82)',
      }}
    >
      구성 예시
    </Box>
  );
}

export default SampleLabel;
