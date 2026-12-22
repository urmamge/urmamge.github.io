import { List } from '@mantine/core';
import { mount } from './render';
import LegalPage, { LegalLink, LegalList, LegalSection, LegalText } from './LegalPage';
import { contactEmail } from './links';
import classes from './Subpage.module.css';

const email = <LegalLink href={`mailto:${contactEmail}`} />;

/** matthewhearst.com/apps/chatplus/privacy-policy */
mount(
  <LegalPage
    back={{ href: '/apps/chatplus/', label: 'Back to Chat+' }}
    eyebrow="chat+"
    title="Privacy Policy"
    updated="22 December 2026"
  >
    <LegalText>
      This policy explains what information Chat+ uses and what happens to it. It also covers Stream Manager, which is Chat+ with an extra screen for
      your stream’s details (both called “the app” here). The app is made by urmamge Productions (Matthew Hearst). If you have a question, email {email}.
    </LegalText>

    <LegalSection heading="The short version">
      <LegalText>
        The app runs on your own PC. It connects straight to Twitch and YouTube for you, keeps everything it saves on your PC, and never sends anything
        to me. There are no accounts, analytics, tracking or ads.
      </LegalText>
    </LegalSection>

    <LegalSection heading="Reading chat">
      <LegalText>
        To show a channel’s chat, the app asks Twitch or YouTube for that channel’s public chat, the same chat anyone can see on their website. This
        doesn’t need you to sign in. It also loads, using the channel’s name or ID:
      </LegalText>
      <LegalList>
        <List.Item>emotes from 7TV, BetterTTV and FrankerFaceZ, and</List.Item>
        <List.Item>a Twitch channel’s recent messages from the recent-messages service (recent-messages.robotty.de), so chat isn’t empty when you open it.</List.Item>
      </LegalList>
      <LegalText>
        If an overlay profile uses a Google font, the overlay and its preview in Settings load that font from Google Fonts.
      </LegalText>
      <LegalText>
        These services see the channel name or font name and your IP address, as any website does. They don’t get anything about your accounts.
      </LegalText>
    </LegalSection>

    <LegalSection heading="Signing in">
      <LegalText>
        Signing in is optional. It’s only needed to send messages, moderate, see your Twitch activity feed or, in Stream Manager, change your stream’s
        details. When you sign in to Twitch or YouTube, you approve the app on Twitch’s or Google’s own page, and they give the app a login token.
      </LegalText>
      <LegalList>
        <List.Item>
          The token is stored in Windows Credential Manager on Windows, or in your keyring on Linux (KWallet or GNOME Keyring), never in a file or anywhere
          else.
        </List.Item>
        <List.Item>
          The app uses it only to do what you ask: send your messages, carry out your moderation actions, show your activity feed, viewer counts, viewer
          list and chat badges, and show your account name and other users’ public profile details (like their profile picture and account age) on user cards.
        </List.Item>
        <List.Item>
          The token only goes to Twitch or Google, whichever one gave it to the app. It’s never sent to me or anyone else, and neither is anything the app
          gets with it.
        </List.Item>
      </LegalList>
    </LegalSection>

    <LegalSection heading="Your Twitch activity feed">
      <LegalText>
        When you’re signed in to Twitch, the app listens for your own channel’s follows, channel point redemptions, bits, hype trains, shoutouts you
        receive and charity donations through Twitch’s EventSub service, and shows them in your chat. This uses the Twitch permissions to read your
        followers, redemptions, bits, hype trains, shoutouts and charity campaigns. Each kind can be turned off in Settings › General. They can show on
        your overlay too, apart from follows, which only show there if you turn them on.
      </LegalText>
    </LegalSection>

    <LegalSection heading="Stream Manager">
      <LegalText>
        Stream Manager also reads and changes your own stream’s title, Twitch category and tags, and YouTube title, description and category, and shows
        your live viewer counts. It only changes them when you ask it to. On Twitch this needs one more permission, to manage your broadcast. On YouTube
        it uses the same permission as sending messages.
      </LegalText>
    </LegalSection>

    <LegalSection heading="YouTube and Google">
      <LegalText>
        The app uses YouTube API Services. By signing in to YouTube in the app, you agree to the{' '}
        <LegalLink href="https://www.youtube.com/t/terms">YouTube Terms of Service</LegalLink>, and Google’s{' '}
        <LegalLink href="https://policies.google.com/privacy">Privacy Policy</LegalLink> covers what Google does with your information.
      </LegalText>
      <LegalText>
        With your permission, the app uses your YouTube account to find your channel name, find a live stream’s chat and viewer count, send chat
        messages, and delete messages, time out, ban or add moderators in live chats you moderate. Stream Manager also reads and changes your own live or
        upcoming stream’s title, description and category. The app doesn’t touch your other videos, comments, subscriptions or anything else.
      </LegalText>
      <LegalText>
        The app’s use and transfer of information received from Google APIs follows the{' '}
        <LegalLink href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</LegalLink>, including
        the Limited Use requirements. It isn’t used for ads, sold, or shared with anyone.
      </LegalText>
      <LegalText>
        You can remove the app’s access at any time from your Google account’s{' '}
        <LegalLink href="https://myaccount.google.com/connections">third-party connections</LegalLink> page.
      </LegalText>
    </LegalSection>

    <LegalSection heading="Twitch">
      <LegalText>
        Twitch’s <LegalLink href="https://www.twitch.tv/p/legal/privacy-notice/">Privacy Notice</LegalLink> covers what Twitch does with your
        information. You can remove the app’s access from Twitch’s <LegalLink href="https://www.twitch.tv/settings/connections">Connections</LegalLink>{' '}
        settings.
      </LegalText>
    </LegalSection>

    <LegalSection heading="Updates">
      <LegalText>
        A few seconds after it starts, the app checks GitHub for a newer version by downloading a small file from the app’s releases page. GitHub sees
        your IP address, as any website does. Nothing about you is sent with it. Updates are signed, so only official releases get installed, and the
        check can be turned off in Settings › About.
      </LegalText>
    </LegalSection>

    <LegalSection heading="What’s saved on your PC">
      <LegalList>
        <List.Item>
          Your settings: tabs, channels, highlights, ignores, overlay profiles, and the client ID and secret of your own Google app if you added one.
        </List.Item>
        <List.Item>Chat logs of the channels you open, if “Save chat logs” is on (it can be turned off in Settings).</List.Item>
        <List.Item>Your login tokens, in Windows Credential Manager or your Linux keyring.</List.Item>
      </LegalList>
      <LegalText>
        The OBS overlay is served by the app on your PC and can only be reached from your PC. Nothing on this list is ever sent to me.
      </LegalText>
    </LegalSection>

    <LegalSection heading="Deleting your data">
      <LegalList>
        <List.Item>Sign out in Settings › Accounts to delete a login token.</List.Item>
        <List.Item>Use “Open logs folder” in Settings › General to delete chat logs.</List.Item>
        <List.Item>
          Uninstall the app and delete its folders to remove everything else. On Windows that’s{' '}
          <code className={classes.path}>%APPDATA%\com.urmamge.chatplus</code> and{' '}
          <code className={classes.path}>%LOCALAPPDATA%\com.urmamge.chatplus</code>. On Linux it’s{' '}
          <code className={classes.path}>~/.config/com.urmamge.chatplus</code> and{' '}
          <code className={classes.path}>~/.local/share/com.urmamge.chatplus</code>. Stream Manager’s folders have{' '}
          <code className={classes.path}>com.urmamge.streammanager</code> in place of <code className={classes.path}>com.urmamge.chatplus</code>.
        </List.Item>
      </LegalList>
      <LegalText>I don’t hold any of your data, so there’s nothing for me to delete, but you’re welcome to email {email} with questions.</LegalText>
    </LegalSection>

    <LegalSection heading="Age">
      <LegalText>You need to be old enough to use Twitch and YouTube to use the app. That’s at least 13, or older in some countries.</LegalText>
    </LegalSection>

    <LegalSection heading="Changes to this policy">
      <LegalText>If this policy changes, the new version will be posted on this page with a new “Last updated” date.</LegalText>
    </LegalSection>
  </LegalPage>,
);
