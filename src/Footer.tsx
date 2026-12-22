import { Anchor, Group, Menu, UnstyledButton } from '@mantine/core';
import { IconBrandGithub, IconCheck, IconCoffee, IconMail, IconPalette } from '@tabler/icons-react';
import { contactEmail, github, kofiUrl } from './links';
import { seasons } from './season';
import { useSiteTheme } from './siteThemeContext';
import { themes } from './themes';
import classes from './App.module.css';

const links = [
  { label: 'contact', text: contactEmail, href: `mailto:${contactEmail}`, icon: IconMail },
  { label: 'ko-fi', text: 'urmamge', href: kofiUrl, icon: IconCoffee },
  { label: 'github', text: github.handle, href: github.href, icon: IconBrandGithub },
];

/** Picks a theme for the rest of the visit, or goes back to the one for today's date. */
function ThemePicker({ labelClass }: { labelClass: string }) {
  const { season, picked, pick } = useSiteTheme();
  const tick = <IconCheck size={14} />;

  return (
    <Menu position="top" shadow="md">
      <Menu.Target>
        <UnstyledButton fz="sm" className={classes.footerLink}>
          <Group gap={6} justify="center">
            <IconPalette size={16} />
            <span className={labelClass}>theme</span>
            {picked ? themes[season].label : `auto (${themes[season].label})`}
          </Group>
        </UnstyledButton>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Item onClick={() => pick(null)} rightSection={!picked && tick}>
          auto, by date
        </Menu.Item>
        <Menu.Divider />
        {seasons.map((option) => (
          <Menu.Item key={option} onClick={() => pick(option)} rightSection={picked === option && tick}>
            {themes[option].label}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
}

/** Footer shared by every page. */
export default function Footer({ labelClass }: { labelClass: string }) {
  return (
    <Group justify="center" gap="xl" mt={80}>
      {links.map(({ label, text, href, icon: Icon }) => (
        <Anchor
          key={label}
          href={href}
          {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
          size="sm"
          className={classes.footerLink}
        >
          <Group gap={6} justify="center">
            <Icon size={16} />
            <span className={labelClass}>{label}</span>
            {text}
          </Group>
        </Anchor>
      ))}
      <ThemePicker labelClass={labelClass} />
    </Group>
  );
}
