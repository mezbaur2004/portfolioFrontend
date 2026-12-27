import { SITE_URL } from '../others/site.js';

const sitemap = () => ['/', '/all-projects', '/contact', '/cv'].map((path) => ({
    url: new URL(path, SITE_URL).href,
}));

export default sitemap;
