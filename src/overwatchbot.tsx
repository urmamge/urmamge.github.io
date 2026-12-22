import { Anchor, Button, Group, List, Stack, Table, Text, Title } from '@mantine/core';
import { IconBrandDiscord, IconBrandGithub } from '@tabler/icons-react';
import { useChangelog } from './changelog';
import { mount } from './render';
import KofiButton from './KofiButton';
import Subpage from './Subpage';
import classes from './Subpage.module.css';

const repo = 'https://github.com/urmamge/overwatchbot';
const changelogFile = `${repo}/blob/main/CHANGELOG.txt`;
const changelogRaw = 'https://raw.githubusercontent.com/urmamge/overwatchbot/main/CHANGELOG.txt';
const invite = 'https://discord.com/oauth2/authorize?client_id=1419678705357160600';

const features = [
  'Type /patchnotes to see the latest hero changes, for one role or one hero, with hero names suggested as you type',
  'See Stadium changes, hotfixes, bug fixes, general changes or map changes instead, and filter Stadium changes by role too',
  'Replies look like the patch notes page: hero portraits, ability names, developer comments and a colour for each role',
  'Long patch notes get page buttons instead of a wall of messages, plus a button to open them on Blizzard’s site',
  'Turn on /autopost to post new patch notes in a channel as soon as they’re out, with an optional role ping',
  'If the newest patch doesn’t have what you asked for, it looks back through up to 6 months of patch notes',
  'Add it to a server, or to your own Discord account so you can use /patchnotes in DMs and group chats too',
  'Type /stats to see hero win rates, pick rates and ban rates for your input and region, filtered by mode, map or rank',
  'Reads the patch notes straight from Blizzard’s website, at most once every 15 minutes',
];

const commands = [
  ['/patchnotes heroes', 'The latest hero changes. Add role:Tank, role:Damage or role:Support for one role'],
  ['/patchnotes hero name:Juno', 'Juno’s latest changes'],
  ['/patchnotes stadium', 'The latest Stadium changes. Add a role to see that role’s heroes'],
  ['/patchnotes hotfix', 'The newest hotfix'],
  ['/patchnotes bugfixes', 'The latest bug fixes'],
  ['/patchnotes general', 'Events, modes and other changes that aren’t about one hero'],
  ['/patchnotes maps', 'Map updates, with before and after screenshots'],
  ['/autopost on channel:#patch-notes', 'Posts new patch notes in that channel. Add ping:@role to ping a role. Needs Manage Server'],
  ['/autopost off', 'Stops posting new patch notes'],
  ['/autopost status', 'Shows where new patch notes are posted'],
  ['/stats tank input:Controller region:Europe', 'The top 3 Tank heroes by win rate. Add sort to rank them by pick rate or ban rate instead'],
  ['/stats damage', 'The top 3 Damage heroes, with the same options as /stats tank'],
  ['/stats support', 'The top 3 Support heroes, with the same options as /stats tank'],
  ['/stats hero name:Juno', 'One hero’s win rate, pick rate and ban rate. Needs an input and region too'],
];

/** A list item, with a leading "/command:" shown in the slash command style. */
function ChangelogItem({ item }: { item: string }) {
  const command = /^(\/[^:]+):\s*(.*)$/.exec(item);
  if (!command) return <>{item}</>;
  return (
    <>
      <span className={classes.slashCommand}>{command[1]}</span> {command[2]}
    </>
  );
}

/** Pulled live from CHANGELOG.txt in the bot's repo, so it updates whenever that file does. */
function Changelog() {
  const changelog = useChangelog(changelogRaw);

  return (
    <div className={classes.panel}>
      <Group justify="space-between" align="baseline" mb="md">
        <Title order={2} fz="h4">
          Changelog
        </Title>
        <Anchor href={changelogFile} target="_blank" rel="noopener noreferrer" c="dark.2" size="xs">
          View on GitHub
        </Anchor>
      </Group>
      {changelog.status === 'loading' && (
        <Text c="dark.2" size="sm">
          Loading changelog…
        </Text>
      )}
      {changelog.status === 'error' && (
        <Text c="dark.2" size="sm">
          Couldn’t load the changelog.{' '}
          <Anchor href={changelogFile} target="_blank" rel="noopener noreferrer" c="accent.4" inherit>
            Read it on GitHub
          </Anchor>
          .
        </Text>
      )}
      {changelog.status === 'ready' && (
        <Stack gap="xl">
          {changelog.versions.map(({ version, blocks }) => (
            <div key={version}>
              <Text c="accent.4" fw={600} mb="xs">
                Version {version}
              </Text>
              <Stack gap="sm">
                {blocks.map((block, i) => (
                  <div key={i}>
                    {block.text && (
                      <Text c="dark.1" size="sm">
                        {block.text}
                      </Text>
                    )}
                    {block.items.length > 0 && (
                      <List c="dark.1" size="sm" spacing={4} mt={block.text ? 6 : 0}>
                        {block.items.map((item) => (
                          <List.Item key={item}>
                            <ChangelogItem item={item} />
                          </List.Item>
                        ))}
                      </List>
                    )}
                  </div>
                ))}
              </Stack>
            </div>
          ))}
        </Stack>
      )}
    </div>
  );
}

/** matthewhearst.com/bots/overwatchbot */
mount(
  <Subpage
    back={{ href: '/bots/', label: 'Back to bots' }}
    action={<KofiButton />}
    eyebrow="discord bot"
    title="Overwatch Bot"
    intro="A Discord bot that shows the latest Overwatch patch notes, for one role, one hero, Stadium, hotfixes, bug fixes or maps, and can post new patch notes in your server as they come out. It has every hero’s win, pick and ban rates too."
  >
    <Stack gap={48}>
      <div className={classes.chatPreview} aria-label="Preview of the bot replying to /patchnotes" role="img">
        <div className={classes.chatCommand}>
          <span className={classes.chatCommandName}>/patchnotes stadium</span> role: Tank
        </div>
        <div className={classes.chatMessage}>
          <div className={classes.chatAvatar} />
          <div style={{ minWidth: 0, flex: 1 }}>
            <div className={classes.chatAuthor}>
              Overwatch Bot <span className={classes.chatTag}>APP</span>
            </div>
            <div className={classes.chatEmbed}>
              <div style={{ minWidth: 0 }}>
                <div className={classes.chatEmbedAuthor}>Stadium · Tank</div>
                <div className={classes.chatEmbedTitle}>D.Va</div>
                <div className={classes.chatBody}>
                  <b>MEKA Ejector - Power</b>
                  <br />• Ultimate Charge cost reduction increased to 60% (Up from 50%).
                </div>
                <div className={classes.chatEmbedFooter}>Overwatch Retail Patch Notes – September 8, 2026</div>
              </div>
              <div className={classes.chatEmbedThumb} />
            </div>
            {/* \uFE0E stops iPhones drawing the arrows as emoji. */}
            <div className={classes.chatButtons}>
              <span className={classes.chatButton}>{'◀\uFE0E Previous'}</span>
              <span className={classes.chatButton}>Page 1/2</span>
              <span className={classes.chatButton}>{'Next ▶\uFE0E'}</span>
              <span className={classes.chatButton}>{'Open patch notes ↗\uFE0E'}</span>
            </div>
          </div>
        </div>
      </div>

      <Group gap="sm">
        <Button component="a" href={invite} target="_blank" rel="noopener noreferrer" color="accent" autoContrast size="md" leftSection={<IconBrandDiscord size={18} />}>
          Add to Discord
        </Button>
        <Button component="a" href={repo} target="_blank" rel="noopener noreferrer" color="secondary.6" size="md" leftSection={<IconBrandGithub size={18} />}>
          View on GitHub
        </Button>
      </Group>

      <div className={classes.panel}>
        <Title order={2} fz="h4" mb="md">
          What it does
        </Title>
        <Stack gap="sm">
          {features.map((feature) => (
            <Text key={feature} c="dark.1" size="sm">
              {feature}
            </Text>
          ))}
        </Stack>
      </div>

      <div className={classes.panel}>
        <Title order={2} fz="h4" mb="md">
          Commands
        </Title>
        <Table className={classes.stackedTable} verticalSpacing="xs" c="dark.1" fz="sm">
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Command</Table.Th>
              <Table.Th>What it does</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {commands.map(([command, description]) => (
              <Table.Tr key={command}>
                <Table.Td>
                  <span className={classes.slashCommand}>{command}</span>
                </Table.Td>
                <Table.Td>{description}</Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </div>

      <Changelog />

      <Text c="dark.3" size="xs">
        Fan-made bot, not affiliated with or endorsed by Blizzard Entertainment. Overwatch is a trademark of Blizzard Entertainment, Inc.{' '}
        <Anchor href="/bots/overwatchbot/privacy-policy/" c="dark.2" inherit>
          Privacy Policy
        </Anchor>{' '}
        ·{' '}
        <Anchor href="/bots/overwatchbot/terms-of-service/" c="dark.2" inherit>
          Terms of Service
        </Anchor>
      </Text>
    </Stack>
  </Subpage>,
);
