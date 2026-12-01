import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import CircularProgress from '@mui/material/CircularProgress';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { inquiryMaxLength, inquiryTypes, validateInquiry } from '../../utils/inquiry.js';

/**
 * InquiryForm 컴포넌트
 *
 * Props:
 * @param {string} initialType - 처음 선택할 문의 유형 [Optional, 기본값: 'product']
 * @param {string} initialMessage - 문의 내용 초기값 [Optional, 기본값: '']
 * @param {function} onSubmit - 검사를 통과한 입력값을 전달 [Required]
 * @param {boolean} isSubmitting - 저장 중이면 버튼을 비활성화하고 로딩 표시 [Optional, 기본값: false]
 *
 * Example usage:
 * <InquiryForm initialType='space' onSubmit={ handleSubmit } />
 */
function InquiryForm({ initialType = 'product', initialMessage = '', onSubmit, isSubmitting = false }) {
  const [values, setValues] = useState({
    type: initialType,
    name: '',
    organization: '',
    phone: '',
    email: '',
    message: initialMessage,
    isAgreed: false,
  });
  const [errors, setErrors] = useState({});

  const setValue = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    const nextErrors = validateInquiry(values);
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) event.currentTarget.elements.namedItem(firstError)?.focus();
    else onSubmit(values);
  };

  /** 입력란 공통 속성 */
  const fieldProps = (name) => ({
    name,
    id: `inquiry-${name}`,
    value: values[name],
    onChange: (event) => setValue(name, event.target.value),
    error: Boolean(errors[name]),
    helperText: errors[name],
    fullWidth: true,
    slotProps: { htmlInput: { maxLength: inquiryMaxLength[name] } },
  });

  return (
    <Box component='form' noValidate onSubmit={ handleSubmit } sx={{ display: 'grid', gap: 2.5 }}>
      <TextField { ...fieldProps('type') } select label='문의 유형'>
        { inquiryTypes.map((type) => <MenuItem key={ type.value } value={ type.value }>{ type.label }</MenuItem>) }
      </TextField>
      <TextField { ...fieldProps('name') } label='이름' required autoComplete='name' />
      <TextField
        { ...fieldProps('organization') }
        label='회사명·기관명'
        required={ values.type === 'business' }
        autoComplete='organization'
      />
      <TextField { ...fieldProps('phone') } label='연락처' type='tel' required autoComplete='tel' />
      <TextField { ...fieldProps('email') } label='이메일 (선택)' type='email' autoComplete='email' />
      <TextField { ...fieldProps('message') } label='문의 내용' required multiline minRows={ 5 } />
      <Box>
        <Typography variant='body2' sx={{ color: 'text.secondary', bgcolor: 'warmGray', p: 2, mb: 1 }}>
          수집 항목: 이름, 연락처, 회사명·기관명, 이메일, 문의 내용 / 목적: 상담 및 견적 안내
          <br />
          보유 기간과 처리방침은 정식 공개 전에 확정해야 합니다. 동의하지 않으면 문의를 신청할 수 없습니다.
        </Typography>
        <FormControlLabel
          label='개인정보 수집·이용에 동의합니다. (필수)'
          control={ (
            <Checkbox
              name='isAgreed'
              checked={ values.isAgreed }
              onChange={ (event) => setValue('isAgreed', event.target.checked) }
            />
          ) }
          sx={{ minHeight: 44 }}
        />
        { errors.isAgreed && <FormHelperText error>{ errors.isAgreed }</FormHelperText> }
      </Box>
      <Button
        type='submit'
        variant='contained'
        size='large'
        disabled={ isSubmitting }
        startIcon={ isSubmitting ? <CircularProgress size={ 18 } color='inherit' /> : null }
      >
        { isSubmitting ? '접수 중' : '상담 신청하기' }
      </Button>
    </Box>
  );
}

export default InquiryForm;
