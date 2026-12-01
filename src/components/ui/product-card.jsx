import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';
import { imageUrl } from '../../utils/asset-url.js';

/**
 * ProductCard 컴포넌트
 *
 * Props:
 * @param {object} product - 제품 데이터 [Required]
 *
 * Example usage:
 * <ProductCard product={ products[0] } />
 */
function ProductCard({ product }) {
  return (
    <Box
      component={ Link }
      to={ `/products/${product.id}` }
      sx={{
        display: 'block',
        color: 'inherit',
        textDecoration: 'none',
        '& img': { transition: 'transform 0.7s ease' },
        '&:hover img': { transform: 'scale(1.04)' },
      }}
    >
      <Box sx={{ overflow: 'hidden', aspectRatio: '4 / 3' }}>
        <Box
          component='img'
          src={ imageUrl(product.images[0]) }
          alt={ `${product.name} 예시 이미지` }
          loading='lazy'
          sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </Box>
      <Typography variant='caption' component='p' sx={{ color: 'text.secondary', mt: 2 }}>
        { product.category }
      </Typography>
      <Typography variant='h6' component='h3'>{ product.name }</Typography>
      <Typography variant='body2' sx={{ color: 'text.secondary' }}>{ product.summary }</Typography>
    </Box>
  );
}

export default ProductCard;
