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
      { label: 'Business website', url: '' },
      { label: 'Web invitation', url: '' },
      { label: 'Photo album', url: '' },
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
    links: [
      { label: 'Game one', url: '' },
      { label: 'Game two', url: '' },
    ],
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
      { label: 'Branding', url: '' },
      { label: 'Posters', url: '' },
      { label: 'PPT deck', url: '' },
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
      { label: 'Video reel', url: '' },
      { label: 'Photo shoot', url: '' },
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
    links: [
      { label: 'Social campaign', url: '' },
      { label: 'Ad campaign', url: '' },
    ],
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
    links: [{ label: 'Full showreel', url: '' }],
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
      'Wedding films': [['Wedding highlight', '']],
      Reels: [
        ['Reel one', ''],
        ['Reel two', ''],
      ],
      'Ad videos': [['Product ad', '']],
    },
  ],
  design: [
    'Design and PPT',
    '🎨',
    {
      Posters: [['Poster one', '']],
      Logos: [['Logo one', '']],
      Presentations: [['PPT deck', '']],
    },
  ],
  photo: [
    'Shooting',
    '📷',
    {
      Events: [['Event shoot', '']],
      Products: [['Product shoot', '']],
      'Web photo albums': [['Album one', '']],
    },
  ],
  web: [
    'Websites',
    '💻',
    {
      'Business sites': [['Website one', '']],
      'Web invitations': [['Invitation one', '']],
    },
  ],
  games: [
    'Games',
    '🎮',
    {
      'My games': [
        ['Game one', ''],
        ['Game two', ''],
      ],
    },
  ],
  social: [
    'Social media',
    '📱',
    {
      'Pages managed': [['Page one', '']],
    },
  ],
  ads: [
    'Meta and Google ads',
    '📈',
    {
      Campaigns: [
        ['Meta campaign', ''],
        ['Google campaign', ''],
      ],
    },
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
