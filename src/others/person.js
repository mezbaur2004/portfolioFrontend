import education from '../lib/education.json';
import experience from '../lib/experience.json';
import profile from '../lib/profile.json';
import { SITE_URL } from './site.js';

const job = experience.find(({ period }) => /present/i.test(period));
const [city, country] = profile.location.split(', ');

// Who the site belongs to, in the form search engines read
// (https://schema.org/Person). Made from the same data as the page.
const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: SITE_URL,
    image: new URL(profile.photo, SITE_URL).href,
    jobTitle: profile.role,
    worksFor: job && { '@type': 'Organization', name: job.company.split(', ')[0] },
    alumniOf: education.map(({ school }) => ({ '@type': 'EducationalOrganization', name: school.split(', ')[0] })),
    address: { '@type': 'PostalAddress', addressLocality: city, addressCountry: country },
    knowsAbout: profile.techStack,
    sameAs: profile.socials
        .filter(({ label }) => ['LinkedIn', 'GitHub', 'Facebook'].includes(label))
        .map(({ url }) => url),
};

export default person;
