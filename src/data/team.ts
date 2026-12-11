/**
 * Team profiles. Only names are confirmed — every other field is intentionally empty.
 * Fill these in when ready; the UI shows a neutral placeholder for anything left blank.
 *
 *   photo:    path under /public, e.g. '/team/praneya.jpg'
 *   phone:    contact number in international format, e.g. '+91 81303 70184'
 *   role:     job title
 *   bio:      one or two sentences
 *   links:    [{ label: 'LinkedIn', href: 'https://…' }]
 */
export type TeamMember = {
  name: string;
  phone?: string;
  photo?: string;
  photoPosition?: string;
  role?: string;
  bio?: string;
  links?: { label: string; href: string }[];
};

export const TEAM: TeamMember[] = [
  { name: 'Praneya Arora', phone: '+91 81303 70184', photo: '/team/praneya.jpg', photoPosition: '50% 38%' },
  { name: 'Raja Raut', phone: '+91 93151 62015', photo: '/team/raja.jpg', photoPosition: '50% 34%' },
  { name: 'Karan Dalal', phone: '+91 93505 02351', photo: '/team/karan.jpg', photoPosition: '50% 42%' },
];
