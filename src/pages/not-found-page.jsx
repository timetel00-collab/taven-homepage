import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import PageMeta from '../components/common/page-meta.jsx';
import Section from '../components/ui/section.jsx';

function NotFoundPage() {
  return (
    <>
      <PageMeta title='페이지를 찾을 수 없습니다' description='요청한 페이지를 찾을 수 없습니다.' />
      <Section isPageTitle eyebrow='404' title='페이지를 찾을 수 없습니다' description='주소를 확인해 주세요.'>
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Button component={ Link } to='/' variant='contained'>홈으로 이동</Button>
        </Box>
      </Section>
    </>
  );
}

export default NotFoundPage;
