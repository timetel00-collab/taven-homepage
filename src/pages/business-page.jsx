import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Step from '@mui/material/Step';
import StepContent from '@mui/material/StepContent';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import Typography from '@mui/material/Typography';
import PageMeta from '../components/common/page-meta.jsx';
import ConsultBanner from '../components/ui/consult-banner.jsx';
import PageBanner from '../components/ui/page-banner.jsx';
import Section from '../components/ui/section.jsx';

/** TODO: 서비스 범위와 납품 절차는 실제 운영 기준으로 확인 필요 */
const services = [
  ['공간 구성 제안', '사용 인원과 업무 방식, 도면을 바탕으로 가구 배치와 제품 구성을 제안합니다.'],
  ['견적 안내', '품목, 수량, 옵션을 정리해 구매 검토에 필요한 견적을 안내합니다.'],
  ['납품 및 설치', '협의한 일정에 맞춰 제품을 납품하고 설치합니다.'],
];

const steps = [
  ['상담 접수', '공간의 용도, 인원, 희망 일정을 알려주세요.'],
  ['현장·도면 확인', '공간 크기와 반입 경로를 확인합니다.'],
  ['제안 및 견적', '배치안과 제품 구성, 견적을 안내합니다.'],
  ['계약 및 일정 협의', '사양과 수량을 확정하고 납품 일정을 정합니다.'],
  ['납품·설치·확인', '설치 후 담당자와 함께 상태를 확인합니다.'],
];

const checklist = [
  '회사명 또는 기관명, 담당자 연락처',
  '필요한 품목과 예상 수량',
  '설치 장소와 희망 납품 일정',
  '예산 범위, 도면 (있는 경우)',
];

function BusinessPage() {
  return (
    <>
      <PageMeta title='기업·관공서 안내' description='기업·공공기관 사무가구 납품 서비스와 설치 절차, 견적 문의 안내' />
      <PageBanner
        image='space-meeting'
        title='기업·관공서 안내'
        description='구매 담당자에게 필요한 납품 정보를 한곳에 정리했습니다.'
      />
      <Section eyebrow='SERVICE' title='서비스 범위'>
        <Grid container spacing={ 4 }>
          { services.map(([title, text]) => (
            <Grid key={ title } size={{ xs: 12, md: 4 }}>
              <Box sx={{ borderTop: 2, borderColor: 'secondary.main', pt: 3 }}>
                <Typography variant='h6' component='h3' sx={{ mb: 1 }}>{ title }</Typography>
                <Typography sx={{ color: 'text.secondary' }}>{ text }</Typography>
              </Box>
            </Grid>
          )) }
        </Grid>
      </Section>
      <Section eyebrow='PROCESS' title='납품·설치 과정' background='warmGray'>
        <Stepper orientation='vertical' sx={{ maxWidth: 640, mx: 'auto' }}>
          { steps.map(([title, text]) => (
            <Step key={ title } active expanded>
              <StepLabel>{ title }</StepLabel>
              <StepContent>
                <Typography variant='body2'>{ text }</Typography>
              </StepContent>
            </Step>
          )) }
        </Stepper>
      </Section>
      <Section eyebrow='CHECKLIST' title='견적 문의 전 준비 정보'>
        <Box component='ul' sx={{ maxWidth: 520, mx: 'auto', my: 0, lineHeight: 2.2 }}>
          { checklist.map((item) => <li key={ item }>{ item }</li>) }
        </Box>
      </Section>
      <ConsultBanner title='업무공간 구축을 상담하세요' buttonLabel='견적 문의하기' type='business' />
    </>
  );
}

export default BusinessPage;
