/** 회사 기본 정보. 화면에 표시하는 값은 여기에서 수정 */
export const company = {
  name: 'TAVEN',
  representative: '박태하',
  phone: '010-8484-4841',
  email: 'timetel00@gmail.com',
};

/** 누르면 전화 앱으로 연결되는 링크 */
export const phoneLink = `tel:${company.phone.replace(/-/g, '')}`;
