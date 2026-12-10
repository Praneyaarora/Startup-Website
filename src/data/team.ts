/**
 * Team profiles. Only names are confirmed — every other field is intentionally empty.
 * Fill these in when ready; the UI shows a neutral placeholder for anything left blank.
 *
 *   photo:    path under /public, e.g. '/team/praneya.jpg'
 *   role:     job title
 *   bio:      one or two sentences
 *   links:    [{ label: 'LinkedIn', href: 'https://…' }]
 */
export type TeamMember = {
  name: string;
  photo?: string;
  role?: string;
  bio?: string;
  links?: { label: string; href: string }[];
};

export const TEAM: TeamMember[] = [
  { name: 'Praneya Arora' },
  { name: 'Raja Raut' },
  { name: 'Karan Dalal' },
];
