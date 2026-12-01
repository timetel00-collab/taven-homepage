import PageMeta from '../components/common/page-meta.jsx';
import BrandStory from '../components/landing/brand-story.jsx';
import BusinessIntro from '../components/landing/business-intro.jsx';
import FeaturedProducts from '../components/landing/featured-products.jsx';
import HeroSection from '../components/landing/hero-section.jsx';
import SpacePreview from '../components/landing/space-preview.jsx';
import ConsultBanner from '../components/ui/consult-banner.jsx';

function HomePage() {
  return (
    <>
      <PageMeta description='TAVEN(타벤)은 기업·관공서·일반 고객을 위한 프리미엄 사무가구 브랜드입니다.' />
      <HeroSection />
      <FeaturedProducts />
      <SpacePreview />
      <BusinessIntro />
      <BrandStory />
      <ConsultBanner title='원하는 공간을 들려주세요' buttonLabel='상담 문의하기' type='space' />
    </>
  );
}

export default HomePage;
