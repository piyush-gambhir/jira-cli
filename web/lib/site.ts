export const site = {
  name: 'Jira CLI',
  binary: 'jira',
  logo: 'jira',
  repo: 'piyush-gambhir/jira-cli',
  tagline: 'Give your agent Jira',
  description:
    'A fast, scriptable CLI over the Jira REST API. Manage issues, JQL search, transitions, comments, boards, and sprints, built for coding agents first.',
  accent: 'oklch(0.72 0.13 235)',
  accentHex: '#3fb1ea',
  /** The one bright colour that plays against the accent. It must carry dark text. */
  highlight: 'oklch(0.89 0.18 98)',
  installCommand:
    'curl -sSfL https://raw.githubusercontent.com/piyush-gambhir/jira-cli/main/install.sh | sh',
  /** Page, link preview and post descriptions for the home page. */
  metadata: {
    description:
      'Agent-ready Jira CLI for Claude Code, OpenAI Codex, Cursor, or any shell harness. Issues, JQL, sprints, and boards via JSON/YAML, read-only, and no-input flags.',
    openGraph:
      'Use Jira CLI from any coding agent or shell harness. JSON/YAML, read-only safety, and no-input automation cover issues, JQL, sprints, and boards.',
    twitter:
      'Harness-agnostic Jira CLI for coding agents. Automate issues, JQL, sprints, and boards from the shell with JSON/YAML, read-only mode, and no-input flags.',
  },
  /** The first paragraph of llms.txt. */
  llmsIntro:
    'Jira CLI is agent-ready and harness-agnostic. Claude Code, OpenAI Codex, Cursor, and any agent harness that can run shell commands can use structured JSON/YAML output, read-only mode, and no-input flags to automate Jira issues, JQL search, sprints, and boards.',
};

export const repositoryUrl = `https://github.com/${site.repo}`;
export const licenseUrl = `${repositoryUrl}/blob/main/LICENSE`;
export const projectDescription =
  'Jira CLI is an independent, unofficial open-source command-line interface for managing Jira Cloud and Server/Data Center from the terminal.';
export const siteMetadataDescription = `${projectDescription} Search with JQL, manage issues and agile workflows, and automate Jira with scriptable output.`;
