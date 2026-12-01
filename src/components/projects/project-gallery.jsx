import { useState } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import useSwipe from '../../hooks/use-swipe.js';
import { projectImageUrl } from '../../utils/projects.js';
import SampleLabel from './sample-label.jsx';

/**
 * ProjectGallery 컴포넌트 (상세 이미지, 썸네일 선택과 스와이프)
 *
 * Props:
 * @param {array} images - 이미지 경로 목록 [Required]
 * @param {string} title - 프로젝트 제목 (대체 텍스트용) [Required]
 * @param {boolean} isSample - '구성 예시' 표시 [Optional, 기본값: false]
 *
 * Example usage:
 * <ProjectGallery images={ project.images } title={ project.title } />
 */
function ProjectGallery({ images, title, isSample = false }) {
  const [selected, setSelected] = useState(0);
  const swipeHandlers = useSwipe((step) => {
    setSelected((index) => (index + step + images.length) % images.length);
  });

  return (
    <Box>
      <Box { ...swipeHandlers } sx={{ position: 'relative', touchAction: 'pan-y' }}>
        { isSample && <SampleLabel /> }
        <Box
          key={ selected }
          className='page-fade'
          component='img'
          src={ projectImageUrl(images[selected]) }
          alt={ `${title} 이미지 ${selected + 1}` }
          sx={{ width: '100%', aspectRatio: { xs: '4 / 3', md: '16 / 9' }, objectFit: 'cover', display: 'block' }}
        />
      </Box>
      <Box sx={{ display: images.length > 1 ? 'flex' : 'none', flexWrap: 'wrap', gap: 1, mt: 1 }}>
        { images.map((image, index) => (
          <ButtonBase
            key={ image }
            aria-label={ `${index + 1}번 이미지 보기` }
            aria-pressed={ selected === index }
            onClick={ () => setSelected(index) }
            sx={{ width: 88, height: 66, border: 2, borderColor: selected === index ? 'primary.main' : 'transparent' }}
          >
            <Box
              component='img'
              src={ projectImageUrl(image) }
              alt=''
              sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </ButtonBase>
        )) }
      </Box>
    </Box>
  );
}

export default ProjectGallery;
