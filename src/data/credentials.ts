// Certifications, courses, and professional memberships/fellowships.
// Same source as the primary project (Profile.pdf).

export interface Credential {
  id: string;
  name: string;
  type: 'certification' | 'course' | 'membership' | 'fellowship' | 'honor';
  issuer?: string;
  note?: string;
}

export const credentials: Credential[] = [
  {
    id: 'aws-ccp',
    name: 'AWS Certified Cloud Practitioner',
    type: 'certification',
    issuer: 'Amazon Web Services',
  },
  {
    id: 'psm',
    name: 'Professional Scrum Master',
    type: 'certification',
    note: 'TODO: confirm issuing body (likely Scrum.org) and level (e.g. PSM I).',
  },
  {
    id: 'crash-course-ds',
    name: 'A Crash Course in Data Science',
    type: 'course',
    note: 'TODO: confirm issuer/platform.',
  },
  {
    id: 'r-programming',
    name: 'R Programming',
    type: 'course',
    note: 'TODO: confirm issuer/platform.',
  },
  {
    id: 'ieee-senior-member',
    name: 'IEEE Senior Member',
    type: 'membership',
    issuer: 'IEEE',
  },
  {
    id: 'iete-fellow',
    name: 'IETE Fellow',
    type: 'fellowship',
    issuer: 'Institution of Electronics and Telecommunication Engineers',
  },
  {
    id: 'bcs-fellow',
    name: 'Fellow of the British Computer Society (FBCS)',
    type: 'fellowship',
    issuer: 'BCS, The Chartered Institute for IT',
  },
  {
    id: 'sigma-xi',
    name: 'Sigma Xi Full Member',
    type: 'membership',
    issuer: 'Sigma Xi, The Scientific Research Honor Society',
  },
  {
    id: 'phi-kappa-phi',
    name: 'Member, Phi Kappa Phi',
    type: 'honor',
    issuer: 'The Honor Society of Phi Kappa Phi',
  },
  {
    id: 'stemup',
    name: 'StemUp Mentoring Network',
    type: 'membership',
    note: 'Named only in LinkedIn summary prose, no role/dates given. TODO: confirm details.',
  },
];
