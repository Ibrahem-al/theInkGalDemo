export interface Artist {
  name: string
  role: string
  specialties: string[]
  bio: string
  image: string
  social: {
    instagram?: string
    tiktok?: string
  }
}

export const artists: Artist[] = [
  {
    name: 'Shae Buckner',
    role: 'Owner & Lead Artist',
    specialties: ['Fine Line', 'Ornamental', 'Botanical'],
    bio: 'Born and raised in Tupelo, Shae traded a full-ride art scholarship for a tattoo machine — and never looked back. Six years later, her delicate line work and ornamental designs have built a following that speaks for itself.',
    image: '/images/artists/shae.svg',
    social: {
      tiktok: 'https://www.tiktok.com/@theinkgalleria',
    },
  },
  {
    name: 'Lamar Standifer',
    role: 'Artist',
    specialties: ['Blackwork', 'Portrait', 'Realism'],
    bio: 'Known around the studio as "Big Country," Lamar brings bold vision to every piece. His blackwork commands attention, and his portraits capture what photographs sometimes miss.',
    image: '/images/artists/lamar.svg',
    social: {
      instagram: 'https://www.instagram.com/bigcountryink/',
    },
  },
  {
    name: 'Marilynn Holguin',
    role: 'Artist',
    specialties: ['Fine Line', 'Floral', 'Script'],
    bio: 'Marilynn\'s hand moves with the patience of a calligrapher. Her florals bloom across skin with a softness that defies the medium — every petal placed with intention.',
    image: '/images/artists/marilynn.svg',
    social: {
      instagram: '#',
    },
  },
  {
    name: 'Ale Villanueva',
    role: 'Artist',
    specialties: ['Color Realism', 'Neo-Traditional', 'Illustrative'],
    bio: 'Ale paints with a needle. His color work pulls from neo-traditional roots but lands somewhere entirely his own — vivid, layered, and alive on the skin.',
    image: '/images/artists/ale.svg',
    social: {
      instagram: '#',
    },
  },
  {
    name: 'Cody',
    role: 'Artist',
    specialties: ['Portrait', 'Realism', 'Black & Grey'],
    bio: 'Cody\'s portraits are the kind that make people do a double take. Hyper-detailed and emotionally resonant, his black and grey work has earned a reputation that precedes him.',
    image: '/images/artists/cody.svg',
    social: {
      instagram: '#',
    },
  },
]
