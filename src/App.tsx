import {
  Badge,
  Box,
  Button,
  Card,
  Container,
  Group,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from '@mantine/core';
import { IconArrowRight, IconArrowUpRight, IconBrandDiscord, IconFileCv, IconMail } from '@tabler/icons-react';
import type { About } from './about';
import Footer from './Footer';
import { contactEmail, sections, type Section, type SiteLink, type Social } from './links';
import { useLiveStatus } from './live';
import ProjectCard from './ProjectCard';
import { featured } from './projects';
import SkinFace from './SkinFace';
import classes from './App.module.css';

interface AppProps {
  name: string;
  /** Optional line under the name. */
  tagline?: string;
  /** Optional "about me" section shown between the header and the rest of the page. */
  about?: About;
  /** The row under the projects: the other main page and my other sites. */
  elsewhere: SiteLink[];
  socials: Social[];
  /** Use the Minecraft-style pixel font for small labels. */
  pixelFont?: boolean;
  /** Show the socials section above the projects instead of below them. */
  socialsFirst?: boolean;
}

/** A small card for a page or site, e.g. the listing pages under the projects. */
function LinkCard({ name, description, icon: Icon, href }: Section & { description?: string }) {
  const external = href.startsWith('http');
  const Arrow = external ? IconArrowUpRight : IconArrowRight;

  return (
    <Card
      component="a"
      href={href}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className={classes.card}
      padding="md"
      radius="lg"
    >
      <Group gap="sm" wrap="nowrap" align={description ? 'flex-start' : 'center'}>
        <ThemeIcon size={40} radius="md" className={classes.icon}>
          <Icon size={22} stroke={1.6} />
        </ThemeIcon>
        <div style={{ minWidth: 0 }}>
          <Text fw={600}>{name}</Text>
          {description && (
            <Text size="xs" c="dark.2">
              {description}
            </Text>
          )}
        </div>
        <Arrow className={classes.arrow} size={20} style={{ marginLeft: 'auto', flexShrink: 0 }} />
      </Group>
    </Card>
  );
}

function SocialCard({ name, handle, icon: Icon, href, live, labelClass }: Social & { labelClass: string }) {
  const isLive = useLiveStatus(live);

  return (
    <Card
      component="a"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={classes.socialCard}
      data-live={isLive || undefined}
      padding="md"
      radius="lg"
    >
      <Group gap="sm" wrap="nowrap">
        <ThemeIcon size={40} radius="md" className={classes.socialIcon}>
          <Icon size={22} stroke={1.6} />
        </ThemeIcon>
        <div style={{ minWidth: 0 }}>
          <Group gap={8} wrap="nowrap">
            <Text fw={600}>{name}</Text>
            {isLive && (
              <Badge size="sm" radius="sm" className={`${classes.liveBadge} ${labelClass}`}>
                <span className={classes.liveDot} />
                live
              </Badge>
            )}
          </Group>
          <Text size="xs" c="secondary.2" className={labelClass}>
            {handle}
          </Text>
        </div>
        <IconArrowUpRight className={classes.arrow} size={20} style={{ marginLeft: 'auto', flexShrink: 0 }} />
      </Group>
    </Card>
  );
}

function AboutSection({ about, labelClass }: { about: About; labelClass: string }) {
  return (
    <Box className={classes.about}>
      <Text component="h2" className={labelClass} c="accent.2" size="xs" mb="sm">
        about me
      </Text>
      <Group align="flex-start" justify="space-between" gap="lg" mb="lg">
        <Stack gap="sm" className={classes.aboutText}>
          {about.paragraphs.map((paragraph) => (
            <Text key={paragraph} c="dark.1">
              {paragraph}
            </Text>
          ))}
        </Stack>

        {about.aka && (
          <div className={classes.aka}>
            <Text className={labelClass} c="dark.3" size="xs" mb={6}>
              other names you may know me by
            </Text>
            <Group gap="xs">
              {about.aka.map((name) => (
                <Badge key={name} size="lg" radius="sm" className={classes.skill}>
                  {name}
                </Badge>
              ))}
            </Group>
          </div>
        )}
      </Group>

      <SimpleGrid cols={{ base: 1, xs: about.facts.length }} spacing="md" mb="lg">
        {about.facts.map(({ label, value }) => (
          <div key={label}>
            <Text className={labelClass} c="dark.3" size="xs">
              {label}
            </Text>
            <Text fw={500}>{value}</Text>
          </div>
        ))}
      </SimpleGrid>

      <Group justify="space-between" align="flex-end" gap="md">
        <div>
          <Text className={labelClass} c="dark.3" size="xs" mb={6}>
            {about.skillsLabel}
          </Text>
          <Group gap="xs">
            {about.skills.map((skill) => (
              <Badge key={skill} size="lg" radius="sm" className={classes.skill}>
                {skill}
              </Badge>
            ))}
          </Group>
        </div>
        {about.contact ? (
          <Group gap="xs">
            <Button
              component="a"
              href={`https://discord.com/users/${about.contact.discordId}`}
              target="_blank"
              rel="noopener noreferrer"
              leftSection={<IconBrandDiscord size={18} />}
              color="secondary.6"
            >
              {about.contact.discord}
            </Button>
            <Button component="a" href={`mailto:${contactEmail}`} leftSection={<IconMail size={18} />} color="accent">
              Email me
            </Button>
          </Group>
        ) : about.cvHref ? (
          <Button component="a" href={about.cvHref} download leftSection={<IconFileCv size={18} />} color="accent">
            Download CV
          </Button>
        ) : (
          <Button component="a" href={`mailto:${contactEmail}`} leftSection={<IconFileCv size={18} />} color="accent">
            Email me for CV
          </Button>
        )}
      </Group>
    </Box>
  );
}

export default function App({
  name,
  tagline,
  about,
  elsewhere,
  socials,
  pixelFont = false,
  socialsFirst = false,
}: AppProps) {
  const labelClass = pixelFont ? classes.pixel : classes.label;

  const projectsSection = (
    <div>
      <Text component="h2" className={labelClass} c="dark.3" size="xs" mb="sm">
        things i've made
      </Text>
      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg" className={`${classes.projectGrid} ${classes.threeWide}`}>
        {featured.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </SimpleGrid>
      <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg" mt="lg">
        {elsewhere.map((link) => (
          <LinkCard key={link.href} {...link} />
        ))}
      </SimpleGrid>
    </div>
  );

  const socialsSection = (
    <Box className={classes.socials}>
      <Text component="h2" className={labelClass} c="secondary.2" size="xs" mb="sm">
        socials
      </Text>
      <SimpleGrid cols={socials.length % 3 === 0 ? { base: 1, md: 3 } : { base: 1, xs: 2 }} spacing="md">
        {socials.map((social) => (
          <SocialCard key={social.name} {...social} labelClass={labelClass} />
        ))}
      </SimpleGrid>
    </Box>
  );

  return (
    <Box component="main" id="top" className={classes.page}>
      <Container size="md" py={{ base: 48, sm: 96 }}>
        <Stack align="center" gap="lg" mb={64} ta="center">
          <SkinFace />
          <Text className={labelClass} c="accent.4" size="sm">
            hi, i'm
          </Text>
          <Title className={classes.name}>{name}</Title>
          {tagline && (
            <Text c="dark.2" maw={520}>
              {tagline}
            </Text>
          )}
        </Stack>

        <Stack gap={56}>
          {about && <AboutSection about={about} labelClass={labelClass} />}
          {socialsFirst ? socialsSection : projectsSection}
          {socialsFirst ? projectsSection : socialsSection}
          <div>
            <Text component="h2" className={labelClass} c="dark.3" size="xs" mb="sm">
              by type
            </Text>
            <SimpleGrid cols={{ base: 1, xs: 2, sm: 4 }} spacing="md">
              {sections.map((section) => (
                <LinkCard key={section.name} {...section} />
              ))}
            </SimpleGrid>
          </div>
        </Stack>

        <Footer labelClass={labelClass} />
      </Container>
    </Box>
  );
}
