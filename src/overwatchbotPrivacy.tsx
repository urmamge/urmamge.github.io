import { List } from '@mantine/core';
import { mount } from './render';
import LegalPage, { LegalLink, LegalList, LegalSection, LegalText } from './LegalPage';
import { contactEmail } from './links';
import classes from './Subpage.module.css';

const email = <LegalLink href={`mailto:${contactEmail}`} />;

/** matthewhearst.com/bots/overwatchbot/privacy-policy (kept in step with PRIVACY.md in the overwatchbot repo) */
mount(
  <LegalPage
    back={{ href: '/bots/overwatchbot/', label: 'Back to Overwatch Bot' }}
    eyebrow="overwatch bot"
    title="Privacy Policy"
    updated="22 December 2026"
  >
    <LegalText>
      This policy explains what information Overwatch Bot (“the bot”) uses and what happens to it. The bot is run by urmamge Productions (Matthew Hearst). If you have a
      question, email {email}.
    </LegalText>

    <LegalSection heading="What the bot collects">
      <LegalText>
        <b>When you use a command or press a button.</b> Discord sends the bot your account details (like your user ID and username), the ID of the
        server and channel you used it in, and what you picked or typed. That includes half-typed hero, map and rank names, so it can suggest the
        rest. Apart from the next two things, the bot uses this only to send you a reply.
      </LegalText>
      <LegalText>
        <b>Multi-page replies.</b> When a reply has page buttons, the bot keeps your user ID and the reply’s ID in memory for 15 minutes, so only you
        can turn the pages. After 15 minutes, or when the bot restarts, they’re gone. They’re never written to disk.
      </LegalText>
      <LegalText>
        <b>Waiting between commands.</b> The bot also keeps your user ID in memory for 3 seconds after you run a command, so nobody can run lots of
        them at once.
      </LegalText>
      <LegalText>
        <b>/autopost.</b> When someone with the Manage Server permission turns on /autopost, the bot saves the server’s ID, the channel’s ID, and the ID
        of the role to ping (if one was picked). It needs these to post new patch notes in the right place. They’re kept until:
      </LegalText>
      <LegalList>
        <List.Item>
          someone runs <code className={classes.slashCommand}>/autopost off</code>,
        </List.Item>
        <List.Item>the bot is removed from the server, or</List.Item>
        <List.Item>the channel is deleted or the bot can no longer see it.</List.Item>
      </LegalList>
      <LegalText>If the file they’re saved in ever gets damaged, they stay in it until it’s been fixed.</LegalText>
      <LegalText>
        <b>Error logs.</b> If something goes wrong, details of the error are written to the bot’s log so it can be fixed. These can include a server,
        channel or role ID, or what was picked or typed in a command. They’re only used for fixing problems.
      </LegalText>
    </LegalSection>

    <LegalSection heading="What the bot doesn’t collect">
      <LegalList>
        <List.Item>It can’t read your messages. It only asks Discord for what it needs to see slash commands, not message content.</List.Item>
        <List.Item>It doesn’t save your username, profile, messages, IP address or anything else about you.</List.Item>
        <List.Item>It doesn’t use analytics, tracking or ads.</List.Item>
      </LegalList>
    </LegalSection>

    <LegalSection heading="Who it’s shared with">
      <LegalText>Nobody. Nothing that says who you are is ever sold, rented or shared.</LegalText>
      <LegalText>
        The bot runs on Discord, so everything you do with it also goes through Discord. Discord’s own{' '}
        <LegalLink href="https://discord.com/privacy">privacy policy</LegalLink> covers that.
      </LegalText>
      <LegalText>
        The bot downloads patch notes and hero stats from Blizzard’s website. For <code className={classes.slashCommand}>/stats</code> it asks for the
        input, region, mode, map and rank you picked, but it doesn’t tell Blizzard who’s asking.
      </LegalText>
    </LegalSection>

    <LegalSection heading="Your choices">
      <LegalList>
        <List.Item>
          Run <code className={classes.slashCommand}>/autopost off</code> to delete your server’s /autopost settings.
        </List.Item>
        <List.Item>
          Remove the bot from your server, or from your account under User Settings › Authorized Apps, to stop it getting any information about you.
        </List.Item>
        <List.Item>Email {email} to ask what the bot has stored about you or your server, or to ask for it to be deleted.</List.Item>
      </LegalList>
    </LegalSection>

    <LegalSection heading="Age">
      <LegalText>You need to be old enough to use Discord to use the bot. That’s at least 13, or older in some countries.</LegalText>
    </LegalSection>

    <LegalSection heading="Changes to this policy">
      <LegalText>If this policy changes, the new version will be posted on this page with a new “Last updated” date.</LegalText>
    </LegalSection>
  </LegalPage>,
);
