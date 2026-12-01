import { useState } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import { imageUrl } from '../../utils/asset-url.js';

/**
 * ProductGallery 컴포넌트 (대표 이미지와 썸네일 선택)
 *
 * Props:
 * @param {array} images - 이미지 이름 목록 [Required]
 * @param {string} name - 제품명 (대체 텍스트용) [Required]
 *
 * Example usage:
 * <ProductGallery images={ product.images } name={ product.name } />
 */
function ProductGallery({ images, name }) {
  const [selected, setSelected] = useState(0);

  return (
    <Box>
      <Box
        component='img'
        src={ imageUrl(images[selected]) }
        alt={ `${name} 예시 이미지 ${selected + 1}` }
        sx={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', display: 'block' }}
      />
      <Box sx={{ display: images.length > 1 ? 'flex' : 'none', gap: 1, mt: 1 }}>
        { images.map((image, index) => (
          <ButtonBase
            key={ image }
            aria-label={ `${index + 1}번 이미지 보기` }
            aria-pressed={ selected === index }
            onClick={ () => setSelected(index) }
            sx={{ width: 88, height: 66, border: 2, borderColor: selected === index ? 'primary.main' : 'transparent' }}
          >
            <Box component='img' src={ imageUrl(image) } alt='' sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </ButtonBase>
        )) }
      </Box>
    </Box>
  );
}

export default ProductGallery;
