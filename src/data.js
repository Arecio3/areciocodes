import searchy from './assets/searchy.webp';
import searchyThumb from './assets/searchy-thumb.webp';
import documaker from './assets/documaker.webp';
import documakerThumb from './assets/documaker-thumb.webp';
import hummingbird from './assets/hummingbird.webp';
import hummingbirdThumb from './assets/hummingbird-thumb.webp';
import valueHaulers from './assets/value-haulers.webp';
import valueHaulersThumb from './assets/value-haulers-thumb.webp';
import popnado from './assets/popnado.webp';
import popnadoThumb from './assets/popnado-thumb.webp';
import halo from './assets/halo.webp';
import haloThumb from './assets/halo-thumb.webp';

export const profiles = {
  linkedin: 'https://www.linkedin.com/in/arecio-canton-95026a208/',
  github: 'https://github.com/Arecio3',
  instagram: 'https://www.instagram.com/areciocodes/',
  twitter: 'https://twitter.com/areciocodes',
  resume: 'https://docdro.id/086tPER',
};

const code = (repo) => ({ label: 'See the code', url: `${profiles.github}/${repo}` });
const site = (url) => ({ label: 'Open the site', url });

// Everything a visitor can find. `tags` are the filter buttons an item appears
// under, and `keywords` are extra words that should find it but aren't shown.
export const items = [
  {
    name: 'Searchy',
    kind: 'Search engine',
    about: 'It is live, so you can try it now.',
    image: searchy,
    thumb: searchyThumb,
    alt: 'Searchy home page with its search box',
    links: [code('search-engine'), site('https://searchy.vercel.app')],
    tags: ['Projects', 'Live sites'],
    keywords: 'google demo app',
  },
  {
    name: 'Documaker',
    kind: 'Document editor',
    about: 'It is live, so you can sign in with Google and try it.',
    image: documaker,
    thumb: documakerThumb,
    alt: 'Documaker welcome page over a city at sunset',
    links: [code('google-docs'), site('https://google-docs-tan.vercel.app')],
    tags: ['Projects', 'Live sites'],
    keywords: 'google docs writing demo app',
  },
  {
    name: 'Hummingbird',
    kind: 'Local landscaping business',
    about: 'A website I built for Hummingbird Lawn Services.',
    image: hummingbird,
    thumb: hummingbirdThumb,
    alt: 'Hummingbird feeding from a pink flower',
    links: [code('Humming_bird')],
    tags: ['Projects', 'Client work'],
    keywords: 'lawn landscaper garden freelance',
  },
  {
    name: 'Value Haulers',
    kind: 'Nationwide trucking business',
    about: 'A website I built for Value Haulers.',
    image: valueHaulers,
    thumb: valueHaulersThumb,
    alt: 'Highway interchange seen from above',
    links: [code('value-haulers')],
    tags: ['Projects', 'Client work'],
    keywords: 'trucks freight transport freelance',
  },
  {
    name: 'Popnado',
    kind: 'US volcano tracker',
    about: 'The code is on GitHub.',
    image: popnado,
    thumb: popnadoThumb,
    alt: 'Glowing lava flowing through dark rock',
    links: [code('popnado')],
    tags: ['Projects'],
    keywords: 'volcanoes map app',
  },
  {
    name: 'Halo',
    kind: 'Social media app',
    about: 'The code is on GitHub.',
    image: halo,
    thumb: haloThumb,
    alt: 'Social media app icons on a phone screen',
    links: [code('social-media')],
    tags: ['Projects'],
    keywords: 'network',
  },
  { name: 'React', mark: 'Re', kind: 'JavaScript library for interfaces', tags: ['Skills'], keywords: 'reactjs front end frontend' },
  { name: 'Next.js', mark: 'Nx', kind: 'React framework', tags: ['Skills'], keywords: 'nextjs front end frontend' },
  { name: 'Node.js', mark: 'No', kind: 'JavaScript on the server', tags: ['Skills'], keywords: 'nodejs back end backend' },
  { name: 'Python', mark: 'Py', kind: 'Programming language', tags: ['Skills'], keywords: 'back end backend' },
  { name: 'CSS', mark: 'Cs', kind: 'Styling and responsive layout', tags: ['Skills'], keywords: 'front end frontend' },
  { name: 'MongoDB', mark: 'Mo', kind: 'Document database', tags: ['Skills'], keywords: 'mongo data back end backend' },
  { name: 'SQL', mark: 'Sq', kind: 'Relational databases', tags: ['Skills'], keywords: 'data back end backend' },
  {
    name: 'UI and UX design',
    mark: 'Ui',
    kind: 'Service',
    about: 'Modern, fast, responsive screens that feel unique but familiar.',
    tags: ['Services'],
    keywords: 'designer website web',
  },
  {
    name: 'Full stack web development',
    mark: 'Fs',
    kind: 'Service',
    about: 'APIs, databases, user accounts, Google sign-in, email and phone confirmation, and SEO.',
    tags: ['Services'],
    keywords: 'website app developer login authentication',
  },
  {
    name: 'Creative projects',
    mark: '3d',
    kind: 'Service',
    about: '3D, games, data modeling and Raspberry Pi builds.',
    tags: ['Services'],
    keywords: 'hardware game',
  },
  {
    name: 'Resume',
    mark: 'Cv',
    kind: 'My background in one document',
    links: [{ label: 'Read my resume', url: profiles.resume }],
    tags: [],
    keywords: 'cv hire hiring job experience about',
  },
  {
    name: 'Contact',
    mark: 'Hi',
    kind: 'Message me on LinkedIn',
    about: 'Have a role, a project or a question about my work? Send me a message.',
    links: [{ label: 'Message me on LinkedIn', url: profiles.linkedin }],
    tags: [],
    keywords: 'email hire hiring job freelance talk',
  },
];
