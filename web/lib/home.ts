import { Bug, GitPullRequest, ListChecks } from 'lucide-react';
import { siteMetadataDescription } from './site';

/** The words on the home page. */
export const home = {
  heading: 'Run your sprint from the terminal',
  intro:
    'Search, file and move Jira issues yourself, or hand the work to your coding agent.',
  /** Tabs of the demo, in the order of the sessions in demo.json. */
  examples: [
    { title: 'Sprint', icon: ListChecks },
    { title: 'File bug', icon: Bug },
    { title: 'Review', icon: GitPullRequest },
  ],
  /** The social card's description. */
  lede:
    'Your agent can search, create and move issues, on Jira Cloud or your own server. You never have to leave the conversation.',
  installNote: 'This gets the latest release and puts it on your machine.',
  structuredDescription: siteMetadataDescription,
  keywords: [
    'coding agent',
    'AI agent CLI',
    'agent harness',
    'MCP-free shell integration',
    'terminal automation',
    'jira automation',
  ],
  agent: {
    service: 'Jira',
    skillPath: 'jira/SKILL.md',
    skillCommand: 'npx skills add piyush-gambhir/jira-cli@jira',
    loginCommand: 'jira auth login --type api_token',
    checkCommand: 'jira status -o json',
    resolveCommand: 'jira commands resolve -- issue delete SHOP-412',
    envPrefix: 'JIRA',
    reads: ['issue list', 'sprint list'],
    writes: ['issue create', 'issue transition'],
  },
  cards: {
    title: 'Every card is one command',
    body: 'Pick one to copy the command behind it.',
  },
  coversIntro: 'What an agent needs for everyday Jira work, and most of the rest.',
  areas: [
    {
      title: 'Issues',
      body: 'Search with JQL or simple filters. Create, edit, assign, move and delete issues, with comments, worklogs, attachments and links.',
      href: '/docs/commands/issues',
    },
    {
      title: 'Boards and sprints',
      body: 'Look through boards, backlogs and epics, and start, update or close a sprint.',
      href: '/docs/commands/agile',
    },
    {
      title: 'Projects, people and fields',
      body: 'Manage projects, look up users and find the custom field you need.',
      href: '/docs/commands/projects-users-fields',
    },
    {
      title: 'Accounts',
      body: 'Keep several Jira sites side by side as named profiles and pick one per command.',
      href: '/docs/authentication',
    },
    {
      title: 'Cloud and self-hosted',
      body: 'The same commands work with Jira Cloud and with Server or Data Center.',
      href: '/docs/compatibility',
    },
  ],
  signIn: {
    title: 'Sign in',
    body: 'Use an API token, OAuth, a personal access token, or a username and password.',
    command: 'jira auth login --type api_token',
  },
};
