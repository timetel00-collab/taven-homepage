import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // 빌드 base: 기본은 GitHub Pages(/taven-homepage/), 카페24 배포는 BASE_PATH=/ 로 빌드. 로컬 개발 서버는 / 유지
  base: command === 'build' ? (process.env.BASE_PATH || '/taven-homepage/') : '/',
  plugins: [react()],
}))
