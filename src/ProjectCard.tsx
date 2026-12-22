import { Card, Group, Text, ThemeIcon, Title } from '@mantine/core';
import { IconArrowRight, IconArrowUpRight } from '@tabler/icons-react';
import { projectHref, type Project } from './projects';
import classes from './App.module.css';

interface ProjectCardProps {
  project: Project;
  /** Heading level of the name: one below whatever heading the cards sit under. */
  order?: 2 | 3;
}

/** A project on the main pages and the listing pages. Opens its page, or its site or repo in a new tab. */
export default function ProjectCard({ project, order = 3 }: ProjectCardProps) {
  const { name, description, icon: Icon, platforms, tech } = project;
  const href = projectHref(project);
  const external = href.startsWith('http');
  const Arrow = external ? IconArrowUpRight : IconArrowRight;

  return (
    <Card
      component="a"
      href={href}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className={classes.card}
      padding="lg"
      radius="lg"
    >
      <Group justify="space-between" align="flex-start" mb="md">
        <ThemeIcon size={48} radius="md" className={classes.icon}>
          <Icon size={26} stroke={1.6} />
        </ThemeIcon>
        <Arrow className={classes.arrow} size={22} />
      </Group>

      <Title order={order} fz="h4" mb={4}>
        {name}
      </Title>
      <Text c="dark.2" size="sm" mb="md">
        {description}
      </Text>
      <Group gap={6} mt="auto">
        {platforms.map((platform) => (
          <span key={platform} className={classes.tag}>
            {platform}
          </span>
        ))}
        <Text span size="xs" c="dark.3" ml={4}>
          {tech}
        </Text>
      </Group>
    </Card>
  );
}
