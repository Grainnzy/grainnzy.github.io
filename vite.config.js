import { defineConfig } from 'vite';

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1];
const isUserSite = repoName && repoName.endsWith('.github.io');

export default defineConfig({
    base: process.env.GITHUB_ACTIONS && repoName && !isUserSite ? /${repoName}/ : '/'
}