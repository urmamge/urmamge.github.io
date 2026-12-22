import { urmamgeAbout } from './about';
import { urmamgeElsewhere, urmamgeSocials } from './links';
import { render } from './render';

render({
  name: 'urmamge',
  about: urmamgeAbout,
  elsewhere: urmamgeElsewhere,
  socials: urmamgeSocials,
  pixelFont: true,
  socialsFirst: true,
});
