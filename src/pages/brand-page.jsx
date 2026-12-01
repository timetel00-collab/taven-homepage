import PageMeta from '../components/common/page-meta.jsx';
import BrandStory from '../components/landing/brand-story.jsx';
import ConsultBanner from '../components/ui/consult-banner.jsx';
import PageBanner from '../components/ui/page-banner.jsx';

function BrandPage() {
  return (
    <>
      <PageMeta title='브랜드' description='공간의 기준을 세우다. TAVEN 브랜드 소개' />
      <PageBanner image='space-executive' title='공간의 기준을 세우다.' description='Furniture for spaces that matter.' />
      <BrandStory />
      <ConsultBanner title='원하는 공간을 들려주세요' buttonLabel='상담 문의하기' type='space' />
    </>
  );
}

export default BrandPage;
