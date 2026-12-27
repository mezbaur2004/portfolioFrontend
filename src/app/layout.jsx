import { SUSE, SUSE_Mono } from 'next/font/google';

// Stylesheets load once, here, so the cascade is identical on every page.
// global.css (tokens and base styles) comes first so component rules win on
// equal specificity.
import '../css/global.css';
import '../css/themeToggle.css';
import '../css/navbar.css';
import '../css/hero.css';
import '../css/projects.css';
import '../css/figures.css';
import '../css/professional.css';
import '../css/skills.css';
import '../css/about.css';
import '../css/contact.css';
import '../css/contact-form.css';
import '../css/cv.css';
import '../css/footer.css';
import '../css/notFound.css';
import '../css/print.css';

import Footer from '../components/main/footer.jsx';
import Navbar from '../components/main/navbar.jsx';
import { SITE_URL } from '../others/site.js';

// Downloaded at build time and served from this site, so text never waits on
// another host. The mono face only appears inside two figures, below the first
// screen, so it isn't preloaded. It names its own fallbacks because Next has no
// metrics for it to make one from.
const sans = SUSE({ subsets: ['latin'], display: 'swap', variable: '--font-suse' });
const mono = SUSE_Mono({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-suse-mono',
    preload: false,
    fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
});

const name = 'Mezbaur Are Rafi';

export const metadata = {
    metadataBase: new URL(SITE_URL),
    title: { default: `${name} — Software Engineer`, template: `%s — ${name}` },
    description: 'Software engineer working on production web applications, Learning Management Systems and eCommerce platforms — full-stack JavaScript, REST APIs, integrations and Linux infrastructure.',
    // No title here, so a shared link carries the title of its own page
    openGraph: {
        type: 'website',
        description: 'Software engineer working on production web applications, Learning Management Systems and eCommerce platforms.',
    },
};

// Resolve the theme before first paint so there is no flash of the wrong one.
// Mirrors the logic in src/others/useTheme.js. data-theme-pref lets the theme
// toggle show the stored choice before React has hydrated.
const themeScript = `(function () {
  var root = document.documentElement;
  try {
    var stored = localStorage.getItem('theme');
    var preference = stored === 'light' || stored === 'dark' || stored === 'system' ? stored : 'system';
    var dark = preference === 'dark'
      || (preference === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    root.setAttribute('data-theme-pref', preference);
    root.style.colorScheme = dark ? 'dark' : 'light';
  } catch (error) {
    root.setAttribute('data-theme', 'dark');
  }
})();`;

// The theme script sets data-theme on <html> before React hydrates, hence
// suppressHydrationWarning. data-scroll-behavior keeps the smooth scrolling
// for in-page anchors but jumps straight to the top on route changes.
const RootLayout = ({ children }) => (
    <html
        lang="en"
        className={`${sans.variable} ${mono.variable}`}
        data-scroll-behavior="smooth"
        suppressHydrationWarning
    >
        <head>
            <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            {/* Updated by useTheme when the theme changes; the layout never
                re-renders it, so the value it sets survives navigation. */}
            <meta name="theme-color" content="#1b2022" />
        </head>
        <body>
            <Navbar />
            {children}
            <Footer />
        </body>
    </html>
);

export default RootLayout;
