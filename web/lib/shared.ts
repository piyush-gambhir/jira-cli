import { site } from './site';

const [user, repo] = site.repo.split('/');

export const siteUrl = `https://projects.piyushgambhir.com/${repo}`;
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const docsContentRoute = '/llms.mdx/docs';

export const gitConfig = { user, repo, branch: 'main' };
