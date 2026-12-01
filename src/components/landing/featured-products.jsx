import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import { products } from '../../utils/products.js';
import ProductGrid from '../ui/product-grid.jsx';
import Section from '../ui/section.jsx';

const featuredIds = ['arden-chair', 'forum-table', 'haven-sofa'];

/** 메인 페이지의 주요 제품 */
function FeaturedProducts() {
  return (
    <Section eyebrow='COLLECTION' title='주요 컬렉션' description='공간의 중심이 되는 가구를 소개합니다.'>
      <ProductGrid items={ products.filter((product) => featuredIds.includes(product.id)) } />
      <Box sx={{ textAlign: 'center', mt: 6 }}>
        <Button component={ Link } to='/products' variant='outlined'>전체 제품 보기</Button>
      </Box>
    </Section>
  );
}

export default FeaturedProducts;
