import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';

/**
 * ProductBadges 컴포넌트 (납품 품목 뱃지)
 *
 * Props:
 * @param {array} products - 품목 이름 목록 [Required]
 *
 * Example usage:
 * <ProductBadges products={ ['회의 테이블'] } />
 */
function ProductBadges({ products }) {
  return (
    <Box
      component='ul'
      aria-label='납품 품목'
      sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, p: 0, m: 0, listStyle: 'none' }}
    >
      { products.map((product) => (
        <li key={ product }>
          <Chip label={ product } size='small' variant='outlined' />
        </li>
      )) }
    </Box>
  );
}

export default ProductBadges;
