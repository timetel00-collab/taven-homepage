import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { Link } from 'react-router-dom';
import Section from './section.jsx';

/**
 * ConsultBanner 컴포넌트 (상담 연결 구역)
 *
 * Props:
 * @param {string} title - 안내 제목 [Required]
 * @param {string} buttonLabel - 버튼 문구 [Required]
 * @param {string} type - 문의 유형 (product | business | space) [Required]
 *
 * Example usage:
 * <ConsultBanner title='공간을 함께 설계합니다' buttonLabel='공간 상담' type='space' />
 */
function ConsultBanner({ title, buttonLabel, type }) {
  return (
    <Section eyebrow='CONSULTATION' title={ title } background='warmGray'>
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <Button component={ Link } to={ `/contact?type=${type}` } variant='contained' size='large'>
          { buttonLabel }
        </Button>
      </Box>
    </Section>
  );
}

export default ConsultBanner;
