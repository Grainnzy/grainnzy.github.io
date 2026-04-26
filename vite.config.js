import { defineConfig } from 'vite';

const repo = process.env.GITHUB_REPOSITORY;
const repoName = repo ? repo.split('/')[1] : '';
const isUserSite = repoName && repoName.endsWith('.github.io');

export default defineConfig({
    base: process.env.GITHUB_ACTIONS && repoName && !isUserSite ? '/' + repoName + '/' : '/'
});