import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { prefersReducedMotion } from './motion.js';

export const THEME_OPTIONS = ['light', 'dark', 'system'];

const STORAGE_KEY = 'theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';
// --bg of each theme, for the browser's own interface
const THEME_COLOR = { dark: '#1b2022', light: '#e8ebe7' };

const readPreference = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return THEME_OPTIONS.includes(stored) ? stored : 'system';
    } catch {
        // Private mode / storage disabled — fall back to following the OS.
        return 'system';
    }
};

const systemPrefersDark = () => window.matchMedia(DARK_QUERY).matches;

const resolve = (preference, prefersDark) => {
    if (preference === 'system') return prefersDark ? 'dark' : 'light';
    return preference;
};

// Fades the whole page from one theme to the other at once, where the browser
// can (see "Theme and page changes" in global.css).
const fadeTheme = (update) => {
    if (!document.startViewTransition || prefersReducedMotion()) {
        update();
        return;
    }

    const root = document.documentElement;
    const done = () => root.removeAttribute('data-theme-fading');
    root.setAttribute('data-theme-fading', '');
    document.startViewTransition(() => flushSync(update)).finished.then(done, done);
};

// Owns the three-way preference (light / dark / system) and reflects the
// resolved theme onto <html data-theme>, which is what the CSS keys off.
// The same resolution runs inline in the root layout before first paint, so
// the first frame already carries the right theme.
//
// Pages are rendered on the server, where neither the stored preference nor
// the OS setting is known. So `preference` starts as null (no option shown as
// active; the inline script's data-theme-pref covers that until hydration),
// is read before the browser paints, and nothing is written to <html> until
// then, so the theme the inline script set is never overwritten with a guess.
const useTheme = () => {
    const [preference, setStoredPreference] = useState(null);
    const [prefersDark, setPrefersDark] = useState(false);

    useLayoutEffect(() => {
        setStoredPreference(readPreference());
        setPrefersDark(systemPrefersDark());
    }, []);

    // Follow the OS while (and only while) the preference is "system".
    useEffect(() => {
        const query = window.matchMedia(DARK_QUERY);
        const onChange = (event) => setPrefersDark(event.matches);

        if (query.addEventListener) query.addEventListener('change', onChange);
        else query.addListener(onChange);

        return () => {
            if (query.removeEventListener) query.removeEventListener('change', onChange);
            else query.removeListener(onChange);
        };
    }, []);

    const resolved = resolve(preference, prefersDark);

    // Before paint, so a fade captures the new theme and not the old one twice
    useLayoutEffect(() => {
        if (!resolved) return;

        const root = document.documentElement;
        root.setAttribute('data-theme', resolved);
        root.setAttribute('data-theme-pref', preference);
        root.style.colorScheme = resolved;

        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', THEME_COLOR[resolved]);
    }, [preference, resolved]);

    // Keep other tabs of the portfolio in step.
    useEffect(() => {
        const onStorage = (event) => {
            if (event.key === STORAGE_KEY && THEME_OPTIONS.includes(event.newValue)) {
                setStoredPreference(event.newValue);
            }
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, []);

    const setPreference = useCallback((next) => {
        if (!THEME_OPTIONS.includes(next)) return;

        const update = () => setStoredPreference(next);
        const current = document.documentElement.getAttribute('data-theme');
        if (resolve(next, systemPrefersDark()) === current) update();
        else fadeTheme(update);

        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // Preference still applies for this page view.
        }
    }, []);

    return { preference, resolved, setPreference };
};

export default useTheme;
