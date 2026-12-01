import { supabase } from '../lib/supabase-client.js';

export const projectCategories = ['ALL', 'OFFICE', 'PUBLIC', 'COMMERCIAL', 'RESIDENTIAL'];

/** 게시된 프로젝트 목록. 게시 여부는 DB의 RLS 정책에서도 한 번 더 제한 */
export const fetchProjects = async () => {
  if (!supabase) throw new Error('Supabase 환경변수가 설정되지 않았습니다.');

  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('is_published', true)
    .order('sort_order')
    .order('id');

  if (error) throw error;
  return data;
};

/** DB의 이미지 경로를 화면 주소로 변환 (외부 주소는 그대로 사용) */
export const projectImageUrl = (path) => {
  if (!path) return `${import.meta.env.BASE_URL}favicon.svg`;
  return /^https?:\/\//.test(path) ? path : `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
};

/** 유형 · 세부 공간 · 지역 · 연도 중 값이 있는 항목만 한 줄로 연결 */
export const projectMeta = (project) => [project.category, project.space_type, project.location, project.project_year]
  .filter(Boolean)
  .join(' · ');
