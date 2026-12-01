/** public/images 안의 이미지 경로를 배포 base 경로에 맞춰 반환 */
export const imageUrl = (name) => `${import.meta.env.BASE_URL}images/photos/${name}.jpg`;
