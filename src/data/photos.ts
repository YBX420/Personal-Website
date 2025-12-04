export type Photo = {
  src: string;
  alt: string;
  caption: string;
  colSpan?: number; // 1 or 2
};

export const photos: Photo[] = [
  {
    src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    alt: 'Abstract geometry',
    caption: 'Studio Process · 2024',
    colSpan: 2
  },
  {
    src: 'https://images.unsplash.com/photo-1517816428104-797678c7cf0c?auto=format&fit=crop&w=800&q=80',
    alt: 'Optical glass',
    caption: 'Light study 01',
    colSpan: 1
  },
  {
    src: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    alt: 'Server room',
    caption: 'Data center visit',
    colSpan: 1
  },
  {
    src: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Robotic arm',
    caption: 'Lab documentation',
    colSpan: 2
  },
  {
    src: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?auto=format&fit=crop&w=800&q=80',
    alt: 'Interface sketch',
    caption: 'UI Drafting',
    colSpan: 1
  },
  {
    src: 'https://images.unsplash.com/photo-1535905557558-afc4877a26fc?auto=format&fit=crop&w=800&q=80',
    alt: 'Books',
    caption: 'Research pile',
    colSpan: 1
  }
];

