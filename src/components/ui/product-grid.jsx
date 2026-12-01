import Grid from '@mui/material/Grid';
import ProductCard from './product-card.jsx';

/**
 * ProductGrid 컴포넌트
 *
 * Props:
 * @param {array} items - 제품 목록 [Required]
 *
 * Example usage:
 * <ProductGrid items={ products } />
 */
function ProductGrid({ items }) {
  return (
    <Grid container spacing={{ xs: 4, md: 5 }}>
      { items.map((product) => (
        <Grid key={ product.id } size={{ xs: 12, sm: 6, md: 4 }}>
          <ProductCard product={ product } />
        </Grid>
      )) }
    </Grid>
  );
}

export default ProductGrid;
