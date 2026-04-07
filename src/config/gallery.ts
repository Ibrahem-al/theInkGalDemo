export type GalleryCategory = 'All' | 'Fine Line' | 'Blackwork' | 'Ornamental' | 'Botanical' | 'Portrait'

export interface GalleryItem {
  id: number
  src: string
  alt: string
  category: GalleryCategory
  artist: string
  aspect: 'tall' | 'wide' | 'square'
}

export const categories: GalleryCategory[] = [
  'All',
  'Fine Line',
  'Blackwork',
  'Ornamental',
  'Botanical',
  'Portrait',
]

export const galleryItems: GalleryItem[] = [
  // Fine Line
  { id: 1, src: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?w=600&h=900&fit=crop', alt: 'Fine line geometric tattoo', category: 'Fine Line', artist: 'Shae', aspect: 'tall' },
  { id: 2, src: 'https://images.unsplash.com/photo-1590246814883-57c511e9e6ac?w=600&h=600&fit=crop', alt: 'Delicate line work tattoo', category: 'Fine Line', artist: 'Marilynn', aspect: 'square' },
  { id: 3, src: 'https://images.unsplash.com/photo-1565058379802-bbe93b2f703a?w=600&h=900&fit=crop', alt: 'Minimal fine line design', category: 'Fine Line', artist: 'Shae', aspect: 'tall' },
  { id: 4, src: 'https://images.unsplash.com/photo-1604869515882-4d10fa4b0492?w=600&h=600&fit=crop', alt: 'Fine line floral tattoo', category: 'Fine Line', artist: 'Marilynn', aspect: 'square' },
  { id: 5, src: 'https://images.unsplash.com/photo-1542556398-95fb5b9f9304?w=600&h=800&fit=crop', alt: 'Thin line abstract tattoo', category: 'Fine Line', artist: 'Shae', aspect: 'tall' },

  // Blackwork
  { id: 6, src: 'https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?w=600&h=900&fit=crop', alt: 'Bold blackwork sleeve', category: 'Blackwork', artist: 'Lamar', aspect: 'tall' },
  { id: 7, src: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?w=600&h=600&fit=crop', alt: 'Blackwork geometric pattern', category: 'Blackwork', artist: 'Lamar', aspect: 'square' },
  { id: 8, src: 'https://images.unsplash.com/photo-1612459284270-27b3a394b529?w=600&h=800&fit=crop', alt: 'Black and grey design', category: 'Blackwork', artist: 'Cody', aspect: 'tall' },
  { id: 9, src: 'https://images.unsplash.com/photo-1475727946784-2f8f8a1232be?w=600&h=600&fit=crop', alt: 'Dark blackwork tattoo', category: 'Blackwork', artist: 'Lamar', aspect: 'square' },
  { id: 10, src: 'https://images.unsplash.com/photo-1562962230-16e4623d36e6?w=600&h=900&fit=crop', alt: 'Solid black tribal design', category: 'Blackwork', artist: 'Lamar', aspect: 'tall' },

  // Ornamental
  { id: 11, src: 'https://images.unsplash.com/photo-1590246815027-aa65e1f42c1a?w=600&h=900&fit=crop', alt: 'Ornamental mandala tattoo', category: 'Ornamental', artist: 'Shae', aspect: 'tall' },
  { id: 12, src: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=600&h=600&fit=crop', alt: 'Ornate pattern tattoo', category: 'Ornamental', artist: 'Shae', aspect: 'square' },
  { id: 13, src: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?w=600&h=800&fit=crop&q=80', alt: 'Detailed ornamental work', category: 'Ornamental', artist: 'Ale', aspect: 'tall' },
  { id: 14, src: 'https://images.unsplash.com/photo-1585652757141-8837d023e0e7?w=600&h=600&fit=crop', alt: 'Decorative lace tattoo', category: 'Ornamental', artist: 'Shae', aspect: 'square' },
  { id: 15, src: 'https://images.unsplash.com/photo-1543935547-04cf807fae5b?w=600&h=900&fit=crop', alt: 'Ornamental chest piece', category: 'Ornamental', artist: 'Ale', aspect: 'tall' },

  // Botanical
  { id: 16, src: 'https://images.unsplash.com/photo-1586162002712-1f246472789f?w=600&h=900&fit=crop', alt: 'Botanical flower tattoo', category: 'Botanical', artist: 'Marilynn', aspect: 'tall' },
  { id: 17, src: 'https://images.unsplash.com/photo-1596401057633-54a921f02010?w=600&h=600&fit=crop', alt: 'Rose tattoo design', category: 'Botanical', artist: 'Shae', aspect: 'square' },
  { id: 18, src: 'https://images.unsplash.com/photo-1560703650-ef3e0f254ae0?w=600&h=800&fit=crop', alt: 'Wildflower sleeve tattoo', category: 'Botanical', artist: 'Marilynn', aspect: 'tall' },
  { id: 19, src: 'https://images.unsplash.com/photo-1614174486168-2a3c7b5b6c2d?w=600&h=600&fit=crop', alt: 'Minimalist plant tattoo', category: 'Botanical', artist: 'Shae', aspect: 'square' },
  { id: 20, src: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?w=600&h=900&fit=crop&q=80', alt: 'Floral back piece', category: 'Botanical', artist: 'Marilynn', aspect: 'tall' },

  // Portrait
  { id: 21, src: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=600&h=900&fit=crop', alt: 'Portrait tattoo realism', category: 'Portrait', artist: 'Cody', aspect: 'tall' },
  { id: 22, src: 'https://images.unsplash.com/photo-1594361862381-e0a2426e3d0c?w=600&h=600&fit=crop', alt: 'Black and grey portrait', category: 'Portrait', artist: 'Cody', aspect: 'square' },
  { id: 23, src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=800&fit=crop', alt: 'Realistic portrait work', category: 'Portrait', artist: 'Lamar', aspect: 'tall' },
  { id: 24, src: 'https://images.unsplash.com/photo-1599351431613-18ef1fdd27e1?w=600&h=600&fit=crop', alt: 'Color portrait tattoo', category: 'Portrait', artist: 'Ale', aspect: 'square' },
  { id: 25, src: 'https://images.unsplash.com/photo-1621112904887-419379ce6824?w=600&h=900&fit=crop', alt: 'Portrait sleeve detail', category: 'Portrait', artist: 'Cody', aspect: 'tall' },
]
