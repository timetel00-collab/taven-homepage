import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import Section from '../ui/section.jsx';

/** 메인 페이지의 기업·공공기관 서비스 소개 */
function BusinessIntro() {
  return (
    <Section
      eyebrow='BUSINESS'
      title='기업·공공기관을 위한 가구 솔루션'
      description='공간 상담부터 제품 구성, 견적, 납품과 설치까지 한 흐름으로 안내합니다.'
    >
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <Button component={ Link } to='/business' variant='outlined'>납품 서비스 알아보기</Button>
      </Box>
    </Section>
  );
}

export default BusinessIntro;
