import { useCallback, useEffect, useRef, useState } from 'react';

// Which of the page's sections the reader is looking at, so the header can
// mark its link. Reads positions on scroll, at most once a frame. With no ids
// (a page without these sections) it does nothing.
//
// It is the section with the largest part of its content on screen. A line
// near the top of the screen would still mark the section above at the end of
// a short one. If several are there in full it is the lowest, unless the
// reader `follow`ed the link of another: then that one, until it leaves.
const useActiveSection = (ids) => {
    const key = ids.join('|');
    const [active, setActive] = useState('');
    const followed = useRef({});
    const update = useRef(null);

    useEffect(() => {
        if (!key) return undefined;

        let frame = 0;
        followed.current = { id: window.location.hash.slice(1) };

        const measure = () => {
            frame = 0;
            const top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
            const bottom = window.innerHeight;

            const sections = key.split('|')
                .map((id) => document.getElementById(id))
                .filter(Boolean)
                .map((node) => {
                    const box = node.getBoundingClientRect();
                    const start = box.top + parseFloat(getComputedStyle(node).paddingTop);
                    const seen = Math.min(box.bottom, bottom) - Math.max(start, top);

                    return {
                        id: node.id,
                        share: Math.max(0, seen) / Math.min(box.bottom - start, bottom - top),
                    };
                });
            if (!sections.length) return;

            const most = Math.max(...sections.map(({ share }) => share));
            const best = sections.filter(({ share }) => share > most - 0.01).map(({ id }) => id);

            const { id, seen } = followed.current;
            if (best.includes(id)) followed.current.seen = true;
            else if (seen) followed.current = {};

            setActive(best.includes(id) ? id : best.at(-1));
        };

        const onScroll = () => {
            if (!frame) frame = window.requestAnimationFrame(measure);
        };

        update.current = onScroll;
        measure();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);

        return () => {
            if (frame) window.cancelAnimationFrame(frame);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, [key]);

    const follow = useCallback((id) => {
        followed.current = { id };
        update.current?.();
    }, []);

    return [active, follow];
};

export default useActiveSection;
