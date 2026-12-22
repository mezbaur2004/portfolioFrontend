import { useCallback, useEffect, useRef, useState } from 'react';

export const prefersReducedMotion = () => (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
);

// Plays a figure's animation the first time it scrolls into view, or earlier
// if `play` is called before that, and again on every later call.
//
//   rest     the finished figure. This is also what the server renders, so a
//            figure is complete without JavaScript and with reduced motion.
//   armed    still below the screen; CSS holds the starting state.
//   playing  running, then back to rest after `duration` ms.
//
// The phase is for CSS only. What a figure says must not depend on it: a
// screen reader, a search or a crawler reads the words before the animation
// has run, and they have to be the finished ones.
export const usePlayOnce = (duration) => {
    const ref = useRef(null);
    const timer = useRef(0);
    const arrival = useRef(null);
    const [phase, setPhase] = useState('rest');

    const play = useCallback(() => {
        clearTimeout(timer.current);
        arrival.current?.disconnect();
        if (prefersReducedMotion()) return;
        setPhase('playing');
        timer.current = setTimeout(() => setPhase('rest'), duration);
    }, [duration]);

    useEffect(() => {
        const node = ref.current;
        // A figure that is already on screen (a reload halfway down the page)
        // stays as it is, rather than blanking itself to play.
        const onScreen = node.getBoundingClientRect().top < window.innerHeight;
        if (onScreen || prefersReducedMotion()) return undefined;

        setPhase('armed');
        arrival.current = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) play();
        }, { rootMargin: '0px 0px -30% 0px' });
        arrival.current.observe(node);

        return () => {
            arrival.current.disconnect();
            clearTimeout(timer.current);
        };
    }, [play]);

    return { ref, phase, play };
};
