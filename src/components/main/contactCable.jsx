'use client';

import React, { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../others/motion.js';
import Plug, { PLUG_LENGTH } from './plug.jsx';

const DEPTH = 14; // how far the plug goes into a port
const PULL = 34; // how far it backs out to move to another one
const BEND = 210; // width of the curve from the floor up to the port

// The cable from the top of the page, now with its plug on. It follows the
// `active` port: out of the old one, along, and into the new one, and reports
// through onLink which port it is in (null while it moves).
//
// Positions are written straight to the SVG on every frame rather than going
// through React state. Until the first one, and without JavaScript, the plug
// waits off screen.
const ContactCable = ({ active, onLink }) => {
    const svg = useRef(null);
    const jacket = useRef(null);
    const shine = useRef(null);
    const plug = useRef(null);
    const motion = useRef(null);

    useEffect(() => {
        const root = svg.current.parentElement;
        const intro = root.querySelector('.contact-intro');
        const list = root.querySelector('.ports');
        const still = prefersReducedMotion();
        const state = { port: 0, y: null, speed: 0, out: still ? 0 : 1, waiting: !still, linked: undefined };
        let place = null;
        let frame = 0;
        let last = 0;

        const measure = () => {
            const box = root.getBoundingClientRect();
            const listBox = list.getBoundingClientRect();
            const introBox = intro.getBoundingClientRect();
            const beside = listBox.top < introBox.bottom;

            place = {
                left: -box.left - 20,
                tip: listBox.left - box.left + DEPTH,
                rows: [...list.children].map((row) => {
                    const { top, height } = row.getBoundingClientRect();
                    return top + height / 2 - box.top;
                }),
                // Beside the text the cable runs in below it. Stacked, there
                // is only room for a straight end from the edge of the screen.
                floor: beside ? Math.max(introBox.bottom - box.top + 56, listBox.bottom - box.top - 60) : null,
            };
        };

        const draw = () => {
            const tip = place.tip - DEPTH * state.out - PULL * state.out;
            const end = tip - PLUG_LENGTH;
            const floor = place.floor ?? state.y;
            const bend = end - BEND;
            const path = place.floor === null
                ? `M${place.left} ${state.y}H${end}`
                : `M${place.left} ${floor}H${bend}C${bend + BEND * 0.6} ${floor} ${end - BEND * 0.6} ${state.y} ${end} ${state.y}`;

            jacket.current.setAttribute('d', path);
            shine.current.setAttribute('d', path);
            plug.current.setAttribute('transform', `translate(${tip} ${state.y})`);
        };

        const report = (port) => {
            if (state.linked === port) return;
            state.linked = port;
            onLink(port);
        };

        const settle = () => {
            state.y = place.rows[state.port];
            state.speed = 0;
        };

        const tick = (now) => {
            const seconds = Math.min(0.032, last ? (now - last) / 1000 : 0.016);
            last = now;

            const goal = place.rows[state.port];
            const away = Math.abs(goal - state.y) > 1.5;
            const outGoal = away || state.waiting ? 1 : 0;
            state.out += (outGoal - state.out) * (1 - Math.exp(-seconds * (away ? 24 : 15)));

            // Clear of the port before moving along (critically damped spring)
            if (away && state.out > 0.6) {
                state.speed += (260 * (goal - state.y) - 32.2 * state.speed) * seconds;
                state.y += state.speed * seconds;
            } else if (!away) {
                settle();
            }

            const done = !away && Math.abs(outGoal - state.out) < 0.01;
            if (done) state.out = outGoal;
            report(!away && state.out < 0.12 ? state.port : null);
            draw();
            frame = done ? 0 : requestAnimationFrame(tick);
        };

        const run = () => {
            if (still) {
                settle();
                draw();
                report(state.port);
            } else if (!frame) {
                last = 0;
                frame = requestAnimationFrame(tick);
            }
        };

        motion.current = (port) => {
            if (port === state.port) return;
            state.port = port;
            state.waiting = false;
            run();
        };

        // Redraw wherever the ports are now, without animating a resize.
        // Observing also reports the first size, which draws the cable.
        const resize = new ResizeObserver(() => {
            measure();
            settle();
            draw();
            if (still) report(state.port);
        });
        measure();
        settle();
        resize.observe(root);

        // Held in front of the first port until the section is on screen
        const arrive = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            arrive.disconnect();
            state.waiting = false;
            run();
        }, { rootMargin: '0px 0px -25% 0px' });
        arrive.observe(list);

        return () => {
            cancelAnimationFrame(frame);
            resize.disconnect();
            arrive.disconnect();
        };
    }, [onLink]);

    useEffect(() => {
        motion.current(active);
    }, [active]);

    return (
        <svg ref={svg} className="contact-cable" aria-hidden="true" focusable="false">
            <path ref={jacket} className="cable-jacket" />
            <path ref={shine} className="cable-shine" />
            <g ref={plug} transform="translate(-9999)"><Plug /></g>
        </svg>
    );
};

export default ContactCable;
