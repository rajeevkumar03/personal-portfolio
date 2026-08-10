import { site } from '../data/site';
import { roles } from '../data/roles';
import { education } from '../data/education';
import { withBase } from './paths';

const SITE_URL = 'https://meetumalhotra.example.com'; // TODO: keep in sync with astro.config.mjs — domain only

export function absoluteUrl(path: string): string {
  return new URL(withBase(path), SITE_URL).toString();
}

export function personJsonLd() {
  const currentRole = roles.find((r) => r.end === 'Present');

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    url: absoluteUrl('/'),
    image: absoluteUrl(site.headshot),
    description: site.headline,
    jobTitle: currentRole?.title,
    worksFor: currentRole
      ? {
          '@type': 'Organization',
          name: currentRole.organization,
        }
      : undefined,
    alumniOf: education.map((e) => ({
      '@type': 'EducationalOrganization',
      name: e.institution,
    })),
    sameAs: [site.linkedin, site.scholar],
  };
}
