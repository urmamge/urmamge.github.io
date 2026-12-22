import { Anchor, Card, Group, SimpleGrid, Text } from '@mantine/core';
import { IconArrowRight, IconArrowUpRight, IconBrandGithub } from '@tabler/icons-react';
import repos from 'virtual:repos';
import { mount } from './render';
import KofiButton from './KofiButton';
import { projects, type Project } from './projects';
import Subpage from './Subpage';
import appClasses from './App.module.css';
import classes from './Subpage.module.css';

/** Repos that are one of the projects on this site use its name, description and page. */
const projectFor = new Map(projects.flatMap((project): [string, Project][] => (project.repo ? [[project.repo, project]] : [])));

const date = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

/** matthewhearst.com/repos: every public repo on github.com/urmamge, listed when the site's built. */
mount(
  <Subpage
    back={{ href: '/portfolio/', label: 'Back to portfolio' }}
    action={<KofiButton />}
    eyebrow="repos"
    title="Repos"
    intro="My public GitHub repos, most recently updated first."
  >
    {repos.length === 0 ? (
      <Text c="dark.2">
        The list didn’t load this time, but they’re all on{' '}
        <Anchor href="https://github.com/urmamge" target="_blank" rel="noopener noreferrer" c="accent.4" inherit>
          github.com/urmamge
        </Anchor>
        .
      </Text>
    ) : (
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg">
        {repos.map((repo) => {
          const project = projectFor.get(repo.name);
          const language = project?.tech ?? repo.language;
          return (
            <Card key={repo.name} className={`${appClasses.card} ${classes.repoCard}`} padding="lg" radius="lg">
              <Group justify="space-between" align="flex-start" wrap="nowrap" mb="xs">
                <div style={{ minWidth: 0 }}>
                  <Anchor
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={classes.repoLink}
                    c="dark.0"
                    fw={700}
                    fz="lg"
                    underline="never"
                  >
                    {repo.name}
                  </Anchor>
                  {project && project.name !== repo.name && (
                    <Text size="sm" c="accent.4">
                      {project.name}
                    </Text>
                  )}
                </div>
                <IconBrandGithub className={appClasses.arrow} size={22} style={{ flexShrink: 0 }} />
              </Group>
              <Text c="dark.2" size="sm" mb="md">
                {project?.description ?? repo.description ?? 'No description yet.'}
              </Text>
              <Group justify="space-between" gap="sm" mt="auto">
                <Text size="xs" c="dark.3">
                  {language && `${language} · `}updated {date(repo.pushedAt)}
                </Text>
                {(project?.page || project?.url) && (
                  <Anchor
                    href={project.page ?? project.url}
                    {...(project.url?.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                    className={classes.repoPage}
                    size="xs"
                    c="secondary.2"
                  >
                    <Group gap={4} wrap="nowrap">
                      {project.page ? 'Its page' : 'The site'} {project.url?.startsWith('http') ? <IconArrowUpRight size={12} /> : <IconArrowRight size={12} />}
                    </Group>
                  </Anchor>
                )}
              </Group>
            </Card>
          );
        })}
      </SimpleGrid>
    )}
  </Subpage>,
);
