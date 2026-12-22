'use client';

import React, { useState } from 'react';
import { usePlayOnce } from '../../others/motion.js';

// The screens of the check-in terminal, in the program's own words
// (checkin.cpp). A scanner works like a keyboard: it types the code and
// presses Enter. The program compares that line with the event's code. If they
// match it adds one to the count, writes the count to a file, and only then
// changes the screen. The whole event shares one code, so the program has no
// "already used" answer and neither does this figure.
const codes = {
    valid: { typed: 'EVENT TICKET', screen: 'admitted' },
    unknown: { typed: 'example.com/menu', screen: 'rejected' },
};

const FACE = [
    "    .-''''''-.    ",
    "  .'  _    _  '.  ",
    ' /   (o)  (o)   \\ ',
    '|                |',
    '|    \\______/    |',
    ' \\              / ',
    "  '.          .'  ",
    "    '-......-'    ",
].join('\n');

const digits = (count) => String(count).padStart(5, '0');

const CheckInTerminal = () => {
    const { ref, phase, play } = usePlayOnce(900);
    const [touched, setTouched] = useState(false);
    const [{ screen, typed, before, count, run }, setState] = useState({
        screen: 'admitted',
        typed: codes.valid.typed,
        before: 0,
        count: 1,
        run: 0,
    });

    const next = (change) => {
        setTouched(true);
        setState((state) => ({ ...state, before: state.count, run: state.run + 1, ...change(state) }));
        play();
    };

    const scan = (name) => next((state) => ({
        ...codes[name],
        count: state.count + (name === 'valid' ? 1 : 0),
    }));

    const restart = () => next(() => ({ screen: 'waiting', typed: '' }));

    return (
        <figure ref={ref} className="figure gate" data-phase={phase}>
            <div className="figure-head">
                <div className="gate-scans" role="group" aria-label="Scan a code">
                    <span className="gate-label" aria-hidden="true">Scan</span>
                    <button type="button" className="btn btn-quiet btn-small" onClick={() => scan('valid')}>
                        Valid
                    </button>
                    <button type="button" className="btn btn-quiet btn-small" onClick={() => scan('unknown')}>
                        Unknown
                    </button>
                </div>
                <button type="button" className="btn btn-quiet btn-small" onClick={restart}>
                    Restart
                </button>
            </div>

            {/* Remounted for every press, so the screens play from the top */}
            <div className={`gate-screen is-${screen}`} key={run}>
                <div className="gate-waiting" aria-hidden={screen !== 'waiting'}>
                    <p>Total admitted</p>
                    <p className="gate-count">[ {digits(before)} ]</p>
                    <p>Scan badge to enter</p>
                    <p className="gate-line">
                        {typed ? <span className="gate-typed">{typed}</span> : 'Waiting for scanner...'}
                    </p>
                </div>

                {screen === 'admitted' && (
                    <div className="gate-answer">
                        <pre className="gate-face" aria-hidden="true">{FACE}</pre>
                        <p className="gate-verdict">Access granted</p>
                        <p>Attendee #{digits(count)} admitted</p>
                    </div>
                )}
                {screen === 'rejected' && (
                    <div className="gate-answer">
                        <p className="gate-verdict">Rejected</p>
                        <p>Invalid credential - do not admit</p>
                    </div>
                )}
            </div>

            <figcaption className="figure-foot">
                <span aria-live={touched ? 'polite' : 'off'}>
                    {screen === 'admitted' && (
                        <><strong className="is-good">Admitted.</strong> The count, now {count}, is saved before the screen turns green.</>
                    )}
                    {screen === 'rejected' && (
                        <><strong className="is-warn">Turned away.</strong> The code is not the event&apos;s, so the count stays at {count}.</>
                    )}
                    {screen === 'waiting' && (
                        <><strong>Restarted.</strong> The count, {count}, was read back from its file.</>
                    )}
                </span>
            </figcaption>
        </figure>
    );
};

export default CheckInTerminal;
