import { agentSetup } from '@/lib/agent-setup';
import { source } from '@/lib/source';
import { llms } from 'fumadocs-core/source';
import { site } from '@/lib/site';
import { getOtherSuiteProjects } from '@/lib/suite';
import { siteUrl } from '@/lib/shared';

export const revalidate = false;

export async function GET() {
  const index = (await llms(source).index()).replace(
    /\]\((\/[^)]+)\)/g,
    (_match, path: string) => `](${siteUrl}${path})`,
  );
  const relatedProjects = getOtherSuiteProjects(site.repo)
    .map(({ href }) => `- ${href}`)
    .join('\n');

  return new Response(
    `${site.llmsIntro}\n\n${agentSetup}\n\n${index}\n\n## Related independent CLI projects\n\n${relatedProjects}\n`,
    {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
      },
    },
  );
}
