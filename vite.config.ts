import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1]
const isProjectPage = repositoryName && !repositoryName.endsWith('.github.io')

export default defineConfig({
  base: process.env.GITHUB_ACTIONS === 'true' && isProjectPage
    ? `/${repositoryName}/`
    : '/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
