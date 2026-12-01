import { useState } from 'react';
import PhoneIcon from '@mui/icons-material/Phone';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import PageMeta from '../components/common/page-meta.jsx';
import InquiryForm from '../components/contact/inquiry-form.jsx';
import Section from '../components/ui/section.jsx';
import { company, phoneLink } from '../utils/company.js';
import { inquiryTypes, isInquiryOpen, submitInquiry } from '../utils/inquiry.js';
import { findProduct } from '../utils/products.js';
import { spaces } from '../utils/spaces.js';

function ContactPage() {
  const [params] = useSearchParams();
  const { key, state } = useLocation();
  /** 신청을 마친 방문 기록의 key. 메뉴로 다시 들어오면 새 양식을 표시 */
  const [submittedKey, setSubmittedKey] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  /** 저장에 실패한 방문 기록의 key. 다른 화면에서 다시 들어오면 안내를 숨김 */
  const [failedKey, setFailedKey] = useState(null);

  const type = inquiryTypes.some((item) => item.value === params.get('type')) ? params.get('type') : 'product';
  const productName = findProduct(params.get('product'))?.name;
  const spaceName = spaces.find((space) => space.id === params.get('space'))?.name;
  /** state.subject 는 Projects 화면의 상담 버튼에서 전달한 프로젝트명 */
  const subject = productName ?? spaceName ?? state?.subject;

  const handleSubmit = async (values) => {
    setIsSubmitting(true);
    setFailedKey(null);
    try {
      await submitInquiry(values);
      setSubmittedKey(key);
      window.scrollTo(0, 0);
    } catch {
      /** 입력 내용은 양식에 그대로 남아 있어 다시 신청할 수 있음 */
      setFailedKey(key);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageMeta title='문의 및 상담' description='TAVEN 제품 문의, 기업·관공서 견적, 공간 구성 상담' />
      <Section
        isPageTitle
        eyebrow='CONTACT'
        title='문의 및 상담'
        description={ isInquiryOpen ? '문의 유형을 선택하고 내용을 남겨주세요.' : '' }
      >
        <Box sx={{ maxWidth: 600, mx: 'auto' }}>
          { !isInquiryOpen ? (
            <Box sx={{ textAlign: 'center' }}>
              <Alert severity='info' sx={{ mb: 3, textAlign: 'left' }}>
                온라인 문의 접수를 잠시 중단했습니다. 접수 준비가 끝나면 다시 열겠습니다.
              </Alert>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1.5 }}>
                <Button href={ phoneLink } variant='contained' startIcon={ <PhoneIcon /> }>
                  전화 상담 { company.phone }
                </Button>
                <Button component={ Link } to='/' variant='outlined'>홈으로 이동</Button>
              </Box>
            </Box>
          ) : submittedKey === key ? (
            <Box sx={{ textAlign: 'center' }}>
              <Alert severity='success' sx={{ mb: 3, textAlign: 'left' }}>
                문의가 접수되었습니다.
              </Alert>
              <Button component={ Link } to='/' variant='contained'>홈으로 이동</Button>
            </Box>
          ) : (
            <>
              <InquiryForm
                key={ key }
                initialType={ type }
                initialMessage={ subject ? `[${subject}] 상담을 요청합니다.\n` : '' }
                onSubmit={ handleSubmit }
                isSubmitting={ isSubmitting }
              />
              { failedKey === key && (
                <Alert severity='error' sx={{ mt: 2 }}>
                  문의를 접수하지 못했습니다. 잠시 후 다시 시도해 주세요.
                </Alert>
              ) }
            </>
          ) }
        </Box>
      </Section>
    </>
  );
}

export default ContactPage;
