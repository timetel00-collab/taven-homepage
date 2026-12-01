import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // GitHub Pages 프로젝트 사이트(/taven-homepage/)용 base. 로컬 개발 서버는 / 유지
  base: command === 'build' ? '/taven-homepage/' : '/',
  plugins: [react()],
}))
