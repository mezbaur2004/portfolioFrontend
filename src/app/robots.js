import { SITE_URL } from '../others/site.js';

const robots = () => ({
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
});

export default robots;
