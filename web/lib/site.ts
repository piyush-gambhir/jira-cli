export const site = {
  name: 'Jira CLI',
  binary: 'jira',
  repo: 'piyush-gambhir/jira-cli',
  tagline: 'Jira from your terminal',
  description:
    'A fast, scriptable CLI over the Jira REST API. Manage issues, JQL search, transitions, comments, boards, and sprints, built for humans and coding agents alike.',
  accent: 'oklch(0.72 0.13 235)',
  accentHex: '#3fb1ea',
  installCommand:
    'curl -sSfL https://raw.githubusercontent.com/piyush-gambhir/jira-cli/main/install.sh | sh',
};

export const repositoryUrl = `https://github.com/${site.repo}`;
export const licenseUrl = `${repositoryUrl}/blob/main/LICENSE`;
export const projectDescription =
  'Jira CLI is an independent, unofficial open-source command-line interface for managing Jira Cloud and Server/Data Center from the terminal.';
export const siteMetadataDescription = `${projectDescription} Search with JQL, manage issues and agile workflows, and automate Jira with scriptable output.`;
