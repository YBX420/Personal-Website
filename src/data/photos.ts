export type Photo = {
  src: string;
  alt: string;
  caption: string;
  colSpan?: number; // 1 or 2
};

export const photos: Photo[] = [
  {
    src: '/images/photos/dscf2727.jpg',
    alt: 'The upside-down house on Brighton seafront at golden hour',
    caption: 'Brighton seafront · Winter light',
    colSpan: 2
  },
  {
    src: '/images/photos/dscf1589.jpg',
    alt: 'Playing bass in a dim living room, white flowers in the foreground',
    caption: 'Bass practice at home · London',
    colSpan: 1
  },
  {
    src: '/images/photos/mewithteleop.jpg',
    alt: 'Wearing the Apple Vision Pro while teleoperating a humanoid robot',
    caption: 'Teleoperation rig · Midea Group, 2025',
    colSpan: 1
  },
  {
    src: '/images/photos/twoeyecamera.jpg',
    alt: 'Stereo eye cameras mounted on the teleoperated humanoid robot',
    caption: 'Stereo eyes of the humanoid · Lab documentation',
    colSpan: 2
  }
];
