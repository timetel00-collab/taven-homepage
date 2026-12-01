import SearchIcon from '@mui/icons-material/Search';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useSearchParams } from 'react-router-dom';
import PageMeta from '../components/common/page-meta.jsx';
import ProductGrid from '../components/ui/product-grid.jsx';
import Section from '../components/ui/section.jsx';
import { categories, products } from '../utils/products.js';

/** 제품 목록. 선택한 카테고리와 검색어는 주소에 저장해 뒤로 가기에도 유지 */
function ProductsPage() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? '전체';
  const keyword = params.get('q') ?? '';
  const query = keyword.trim().toLowerCase();

  const items = products.filter((product) => (
    (category === '전체' || product.category === category)
    && `${product.name} ${product.category} ${product.summary}`.toLowerCase().includes(query)
  ));

  const updateParam = (name, value) => {
    const next = new URLSearchParams(params);
    if (value && value !== '전체') next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <PageMeta title='제품' description='TAVEN의 의자, 데스크, 회의 테이블, 소파, 수납가구를 살펴보세요.' />
      <Section isPageTitle eyebrow='PRODUCTS' title='제품' description='카테고리를 선택하거나 제품명을 검색하세요.'>
        <TextField
          fullWidth
          type='search'
          label='제품 검색'
          value={ keyword }
          onChange={ (event) => updateParam('q', event.target.value) }
          slotProps={{
            input: { startAdornment: <InputAdornment position='start'><SearchIcon /></InputAdornment> },
          }}
          sx={{ maxWidth: 520, display: 'flex', mx: 'auto', mb: 3 }}
        />
        <Box
          role='group'
          aria-label='제품 카테고리'
          sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1, mb: 5 }}
        >
          { categories.map((item) => (
            <Chip
              key={ item }
              label={ item }
              clickable
              aria-pressed={ category === item }
              color={ category === item ? 'primary' : 'default' }
              variant={ category === item ? 'filled' : 'outlined' }
              onClick={ () => updateParam('category', item) }
            />
          )) }
        </Box>
        <Typography variant='body2' role='status' sx={{ color: 'text.secondary', mb: 2 }}>
          { items.length }개의 제품 (예시 데이터)
        </Typography>
        { items.length > 0 ? <ProductGrid items={ items } /> : (
          <Typography sx={{ textAlign: 'center', py: 8 }}>
            조건에 맞는 제품이 없습니다. 검색어나 카테고리를 바꿔 보세요.
          </Typography>
        ) }
      </Section>
    </>
  );
}

export default ProductsPage;
