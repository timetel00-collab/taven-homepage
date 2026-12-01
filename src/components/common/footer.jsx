import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import { company, phoneLink } from '../../utils/company.js';
import TavenLogo from './taven-logo.jsx';

/** 하단 브랜드·회사 정보. TODO: 개인정보 처리방침 추가 */
function Footer() {
  return (
    <Box component='footer' sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', py: { xs: 5, md: 7 } }}>
      <Container maxWidth='lg' sx={{ px: { xs: 2, md: 3 } }}>
        <TavenLogo sx={{ height: 24, mb: 3 }} />
        <Typography variant='body2' sx={{ opacity: 0.8 }}>
          기업·관공서·일반 고객을 위한 프리미엄 사무가구
        </Typography>
        <Box sx={{ my: 2 }}>
          <Typography variant='body2'>회사명 { company.name }</Typography>
          <Typography variant='body2'>대표자 { company.representative }</Typography>
          <Typography variant='body2'>
            연락처{ ' ' }
            <Link
              href={ phoneLink }
              color='inherit'
              sx={{ display: 'inline-block', py: 1 }}
            >
              { company.phone }
            </Link>
          </Typography>
          <Typography variant='body2'>
            이메일{ ' ' }
            <Link href={ `mailto:${company.email}` } color='inherit' sx={{ display: 'inline-block', py: 1 }}>
              { company.email }
            </Link>
          </Typography>
        </Box>
        <Typography variant='body2' sx={{ opacity: 0.8 }}>
          현재 제품·공간·프로젝트 정보는 화면 확인용 예시이며, 사진은 연출용 스톡 이미지로 TAVEN 제품이나 납품 사례가 아닙니다.
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;
