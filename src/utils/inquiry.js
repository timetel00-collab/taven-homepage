import { supabase } from '../lib/supabase-client.js';

/**
 * 문의 접수 여부. 닫을 때는 false 로 바꾸고, DB에서도 inquiries 테이블의 등록 권한을 회수해야 함
 * revoke insert (type, name, organization, phone, email, message, consented)
 * on public.inquiries from anon, authenticated;
 */
export const isInquiryOpen = true;

/** 입력 가능한 최대 글자 수. DB의 inquiries 테이블 제한과 동일 */
export const inquiryMaxLength = {
  name: 50,
  organization: 100,
  phone: 20,
  email: 120,
  message: 3000,
};

export const inquiryTypes = [
  { value: 'product', label: '제품 문의' },
  { value: 'business', label: '기업·관공서 견적' },
  { value: 'space', label: '공간 구성 상담' },
];

/** 입력값 검사. 오류가 있는 항목만 { 필드명: 안내문 } 형태로 반환 */
export const validateInquiry = (values) => {
  const errors = {};
  if (!values.name.trim()) errors.name = '이름을 입력해 주세요.';
  if (!/^0\d{8,10}$/.test(values.phone.replace(/[-\s]/g, ''))) {
    errors.phone = '연락처를 확인해 주세요. 예: 010-1234-5678';
  }
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = '이메일 형식을 확인해 주세요.';
  }
  if (values.type === 'business' && !values.organization.trim()) {
    errors.organization = '회사명 또는 기관명을 입력해 주세요.';
  }
  if (!values.message.trim()) errors.message = '문의 내용을 입력해 주세요.';
  if (!values.isAgreed) errors.isAgreed = '개인정보 수집·이용에 동의해 주세요.';
  Object.entries(inquiryMaxLength).forEach(([name, max]) => {
    if (values[name].trim().length > max) errors[name] = `${max}자 이내로 입력해 주세요.`;
  });
  return errors;
};

/**
 * 문의를 Supabase inquiries 테이블에 저장. 실패하면 오류를 던짐
 * 방문자는 RLS 정책상 등록만 가능하므로 저장 결과를 다시 조회(.select)하지 않음
 */
export const submitInquiry = async (values) => {
  if (!supabase) throw new Error('Supabase 환경변수가 설정되지 않았습니다.');

  const { error } = await supabase.from('inquiries').insert({
    type: values.type,
    name: values.name.trim(),
    organization: values.organization.trim() || null,
    phone: values.phone.trim(),
    email: values.email.trim() || null,
    message: values.message.trim(),
    consented: values.isAgreed,
  });

  if (error) throw error;
};
