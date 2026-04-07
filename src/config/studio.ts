export const studio = {
  name: 'The Ink Galleria',
  tagline: 'Where Art Meets Ink',
  phone: '(662) 523-8833',
  phoneRaw: '+16625238833',
  email: 'theinkgalleria@gmail.com',
  address: {
    street: '209 Court Street',
    city: 'Tupelo',
    state: 'MS',
    full: '209 Court Street, Tupelo, MS',
    landmark: 'Across from the courthouse & Lyric Theater',
  },
  hours: [
    { days: 'Monday – Thursday', time: '11:00 AM – 10:00 PM' },
    { days: 'Friday – Saturday', time: '11:00 AM – 12:00 AM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  walkIns: '4:00 PM – 9:00 PM Daily',
  social: {
    facebook: 'https://www.facebook.com/theinkgalleria/',
    tiktok: 'https://www.tiktok.com/@theinkgalleria',
    instagram: '#',
  },
} as const
