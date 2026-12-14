export const ME = {
  name: 'YOUR NAME',
  phone: '',
  email: '',
};

export const SECTIONS = [
  {
    id: 'start',
    lines: ['Ideas,', 'in motion.'],
    description:
      'Websites, games, design, video and ads by one creator. Scroll to fly through.',
    links: [],
  },
  {
    id: 'spark',
    lines: ['A spark'],
    description: 'Every brand starts as one small idea.',
    links: [],
  },
  {
    id: 'web',
    lines: ['Web'],
    description: 'Business sites, web invitations and web photo albums.',
    links: [
      { label: 'GoProTeen', url: 'https://goproteen-5arl.vercel.app/' },
      { label: 'RunHiTech', url: 'https://runhitech.vercel.app/' },
      { label: 'Saloon', url: 'https://saloon1.vercel.app/' },
      { label: 'Laurel', url: 'https://laurel-tau.vercel.app/' },
    ],
  },
  {
    id: 'home',
    lines: ['A home'],
    description: 'The idea gets a place to live online.',
    links: [],
  },
  {
    id: 'games',
    lines: ['Games'],
    description: 'Playable games for fun, learning and brand promotion.',
    links: [],
  },
  {
    id: 'play',
    lines: ['People play'],
    description: 'A game turns visitors into players.',
    links: [],
  },
  {
    id: 'design',
    lines: ['Design'],
    description: 'Graphic design and PowerPoint presentations.',
    links: [
      { label: 'PPT Deck 1', url: 'https://www.canva.com/design/DAHYlIIzKbA/c2_wfENahKEKbzV7AHNCbQ/' },
      { label: 'PPT Deck 2', url: 'https://www.canva.com/design/DAHVbdH6qIw/_goEwJ_Zahh_h4_-1Iym6A/' },
    ],
  },
  {
    id: 'face',
    lines: ['A face'],
    description: 'Design gives it a look people remember.',
    links: [],
  },
  {
    id: 'film',
    lines: ['Film'],
    description: 'Photo and video shooting, then editing.',
    links: [
      { label: 'Showreel 1', url: '/videos/0.mp4' },
      { label: 'Showreel 2', url: '/videos/1.mp4' },
    ],
  },
  {
    id: 'voice',
    lines: ['A voice'],
    description: 'Camera and edit make it speak.',
    links: [],
  },
  {
    id: 'growth',
    lines: ['Growth'],
    description: 'Social media management, Meta ads and Google ads.',
    links: [],
  },
  {
    id: 'crowd',
    lines: ['A crowd'],
    description: 'Social and ads bring people in.',
    links: [],
  },
  {
    id: 'reel',
    lines: ['Showreel'],
    description: 'Cuts, transitions and motion graphics.',
    links: [{ label: 'Full showreel', url: '/videos/2.mp4' }],
  },
  {
    id: 'process',
    lines: ['How it', 'works'],
    description: 'Talk, plan, create, refine, deliver.',
    links: [],
  },
  {
    id: 'talk',
    lines: ['Let’s build', 'yours.'],
    description: 'Tell me what you need.',
    links: [
      { label: 'WhatsApp', url: `https://wa.me/${ME.phone}` },
      { label: 'Email', url: `mailto:${ME.email}` },
    ],
  },
];

export const SUBTITLES = [
  'Prologue: an empty frame.',
  'Something flickers.',
  'Pieces begin to gather.',
  'Pages open like doors.',
  'Now it moves when you touch it.',
  'Rules, rewards, one more try.',
  'Colour finds its shape.',
  'Every detail on purpose.',
  'Lights. Camera.',
  'Cut to the beat.',
  'The numbers start to climb.',
  'Strangers become customers.',
  'Here is the highlight reel.',
  'Five steps, one team.',
  'Your chapter is next.',
];

export const KINETIC_FX = [
  'translateY(1em) rotateX(90deg)',
  'translateX(-2em) skewX(40deg)',
  'scale(4)',
  'rotate(120deg) scale(.2)',
  'translateY(-2em)',
  'rotateY(180deg)',
  'translateX(3em) skewX(-50deg)',
  'scale(0)',
  'translateY(1.5em) rotate(-30deg)',
];

// MY STUDIO. Add work as ['Title', 'link', 'optionalImageSrc'] inside each folder.
export const WORK = {
  video: [
    'Video editing',
    '🎬',
    {
      Showreels: [
        ['Video 0', '/videos/0.mp4'],
        ['Video 1', '/videos/1.mp4'],
        ['Video 2', '/videos/2.mp4'],
      ],
      Reels: [
        ['Video 3', '/videos/3.mp4'],
        ['Video 4', '/videos/4.mp4'],
      ],
      'Ad videos': [
        ['Video 5', '/videos/5.mp4'],
        ['Video 6', '/videos/6.mp4'],
      ],
    },
  ],
  design: [
    'Design and PPT',
    '🎨',
    {
      'PPT decks': [
        ['PPT Deck 1', 'https://www.canva.com/design/DAHYlIIzKbA/c2_wfENahKEKbzV7AHNCbQ/'],
        ['PPT Deck 2', 'https://www.canva.com/design/DAHVbdH6qIw/_goEwJ_Zahh_h4_-1Iym6A/'],
      ],
    },
  ],
  photo: [
    'Shooting',
    '📷',
    'Event photography, product shoots, and curated web photo albums tailored to your brand.',
  ],
  web: [
    'Websites',
    '💻',
    {
      'Business sites': [
        ['GoProTeen', 'https://goproteen-5arl.vercel.app/'],
        ['RunHiTech', 'https://runhitech.vercel.app/'],
        ['Saloon', 'https://saloon1.vercel.app/'],
        ['Laurel', 'https://laurel-tau.vercel.app/'],
      ],
    },
  ],
  games: [
    'Games',
    '🎮',
    'Playable 2D and 3D browser games built for fun, learning, and brand promotion.',
  ],
  social: [
    'Social media',
    '📱',
    'End-to-end social media management, content strategy, and consistent audience growth.',
  ],
  ads: [
    'Meta and Google ads',
    '📈',
    'Targeted Meta and Google ad campaigns designed to bring customers straight to your business.',
  ],
};

export const SCENE_IDS = [
  'start',
  'web',
  'games',
  'design',
  'film',
  'growth',
  'reel',
  'process',
  'talk',
];

export const SPLAT_ORDER = [0, 1, 2, 3, 3, 4, 4, 7, 5, 9, 6, 8, 5, 7, 1];
