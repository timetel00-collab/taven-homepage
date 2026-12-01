import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { Link, useParams } from 'react-router-dom';
import PageMeta from '../components/common/page-meta.jsx';
import ProductGallery from '../components/ui/product-gallery.jsx';
import Section from '../components/ui/section.jsx';
import { findProduct } from '../utils/products.js';
import NotFoundPage from './not-found-page.jsx';

function ProductDetailPage() {
  const { productId } = useParams();
  const product = findProduct(productId);

  if (!product) return <NotFoundPage />;

  const contactPath = `/contact?type=product&product=${product.id}`;
  const specs = [
    ['사이즈', product.size],
    ['소재', product.material],
    ['옵션', product.options.join(', ')],
  ];

  return (
    <>
      <PageMeta title={ product.name } description={ product.summary } />
      <Section>
        <Button component={ Link } to='/products' color='inherit' sx={{ mb: 2, px: 0 }}>← 제품 목록</Button>
        <Grid container spacing={{ xs: 4, md: 6 }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <ProductGallery key={ product.id } images={ product.images } name={ product.name } />
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <Typography variant='body2' sx={{ color: 'text.secondary' }}>{ product.category }</Typography>
            <Typography variant='h1' sx={{ fontSize: { xs: '1.75rem', md: '2.3rem' }, mb: 2 }}>
              { product.name }
            </Typography>
            <Typography sx={{ mb: 4 }}>{ product.description }</Typography>
            <Typography variant='h6' component='h2'>제품 사양</Typography>
            <Table aria-label='제품 사양'>
              <TableBody>
                { specs.map(([label, value]) => (
                  <TableRow key={ label }>
                    <TableCell component='th' scope='row' sx={{ width: 88, pl: 0, color: 'text.secondary' }}>
                      { label }
                    </TableCell>
                    <TableCell>{ value }</TableCell>
                  </TableRow>
                )) }
              </TableBody>
            </Table>
            <Typography variant='caption' component='p' sx={{ color: 'text.secondary', mt: 1 }}>
              화면 확인용 예시 사양이며 실제 제품 정보가 아닙니다.
            </Typography>
            <Box sx={{ display: { xs: 'none', md: 'block' }, mt: 4 }}>
              <Button component={ Link } to={ contactPath } variant='contained' fullWidth>상담·견적 문의</Button>
            </Box>
          </Grid>
        </Grid>
      </Section>
      {/* 모바일 하단 고정 상담 버튼 */}
      <Paper
        square
        elevation={ 3 }
        sx={{
          display: { md: 'none' },
          position: 'sticky',
          bottom: 'calc(64px + env(safe-area-inset-bottom))',
          zIndex: 'appBar',
          p: 1.5,
        }}
      >
        <Button component={ Link } to={ contactPath } variant='contained' fullWidth>상담·견적 문의</Button>
      </Paper>
    </>
  );
}

export default ProductDetailPage;
