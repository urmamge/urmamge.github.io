import { portfolioAbout } from './about';
import { portfolioElsewhere, portfolioSocials } from './links';
import { render } from './render';

render({
  name: 'Matthew Hearst',
  tagline:
    "Software Engineering student at Queen's University Belfast. I make desktop apps, Discord bots and OBS plugins.",
  about: portfolioAbout,
  elsewhere: portfolioElsewhere,
  socials: portfolioSocials,
});
