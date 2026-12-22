'use client';

import React, { useEffect, useRef, useState } from 'react';
import { attendance } from '../../others/attendance.js';
import { usePlayOnce } from '../../others/motion.js';

const at = (hours, minutes) => hours * 60 + minutes;
const clock = (time) => `${Math.floor(time / 60)}:${String(time % 60).padStart(2, '0')}`;

// The class, and the stretch of time the figure shows around it
const CLASS_START = at(10, 0);
const CLASS_END = at(11, 0);
const FROM = at(9, 45);
const TO = at(11, 15);

const example = [
    { device: 'Laptop', from: at(9, 52), to: at(10, 21) },
    { device: 'Phone', from: at(10, 15), to: at(10, 38) },
    { device: 'Laptop', from: at(10, 46), to: at(11, 6) },
];

const DURATION = 1900;
const percentOf = (time) => ((time - FROM) / (TO - FROM)) * 100;
const span = ({ from, to }) => ({ left: `${percentOf(from)}%`, width: `${percentOf(to) - percentOf(from)}%` });

// Runs from FROM to TO while the figure plays; otherwise the whole hour shows.
const usePlayhead = (phase) => {
    const [time, setTime] = useState(TO);

    useEffect(() => {
        if (phase !== 'playing') {
            setTime(phase === 'armed' ? FROM : TO);
            return undefined;
        }

        let frame = 0;
        let begin = 0;
        const tick = (now) => {
            begin = begin || now;
            const progress = Math.min(1, (now - begin) / DURATION);
            setTime(FROM + progress * (TO - FROM));
            if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [phase]);

    return time;
};

const AttendanceFigure = () => {
    const { ref, phase } = usePlayOnce(DURATION);
    const now = usePlayhead(phase);
    const track = useRef(null);
    const drag = useRef(null);
    const [sessions, setSessions] = useState(example);
    const [touched, setTouched] = useState(false);

    const move = (index, from) => {
        setTouched(true);
        setSessions((list) => list.map((session, position) => {
            if (position !== index) return session;
            const length = session.to - session.from;
            const next = Math.max(FROM, Math.min(TO - length, from));
            return { ...session, from: next, to: next + length };
        }));
    };

    const onPointerDown = (event, index) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { index, x: event.clientX, from: sessions[index].from };
    };

    const onPointerMove = (event) => {
        if (!drag.current) return;
        const { index, x, from } = drag.current;
        const minutes = ((event.clientX - x) / track.current.offsetWidth) * (TO - FROM);
        move(index, Math.round(from + minutes));
    };

    const onPointerEnd = () => {
        drag.current = null;
    };

    const onKeyDown = (event, index) => {
        const { from } = sessions[index];
        const next = {
            ArrowLeft: from - 1,
            ArrowDown: from - 1,
            ArrowRight: from + 1,
            ArrowUp: from + 1,
            PageDown: from - 5,
            PageUp: from + 5,
            Home: FROM,
            End: TO,
        }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        move(index, next);
    };

    // While playing, only the part of each connection that has already
    // happened is counted. The bar grows smoothly, the text by whole minutes.
    const countedUntil = (time) => attendance(
        sessions
            .map((session) => ({ ...session, to: Math.min(session.to, time) }))
            .filter((session) => session.to > session.from),
        CLASS_START,
        CLASS_END,
    );
    const { counted } = countedUntil(now);
    const { minutes, percent, status } = countedUntil(Math.floor(now));
    const tone = { Present: 'good', Partial: 'blue', Absent: 'warn' }[status];

    return (
        <figure ref={ref} className="figure attendance" data-phase={phase}>
            <div className="attendance-chart">
                <span className="attendance-window" style={{ '--from': percentOf(CLASS_START), '--to': percentOf(CLASS_END) }} aria-hidden="true">
                    <span>{clock(CLASS_START)}</span>
                    <span>Class</span>
                    <span>{clock(CLASS_END)}</span>
                </span>
                {phase === 'playing' && (
                    <span className="attendance-now" style={{ '--at': percentOf(now) }} aria-hidden="true"></span>
                )}

                {sessions.map((session, index) => {
                    const length = session.to - session.from;
                    // The times go on the side of the bar with more room
                    const timesBefore = percentOf(session.from) > 100 - percentOf(session.to);
                    const inside = {
                        '--in': `${(Math.max(0, CLASS_START - session.from) / length) * 100}%`,
                        '--out': `${(Math.max(0, Math.min(length, CLASS_END - session.from)) / length) * 100}%`,
                    };

                    return (
                        <div className="attendance-row" key={index}>
                            <span aria-hidden="true">{session.device}</span>
                            <span className="attendance-track" ref={index === 0 ? track : undefined}>
                                <span
                                    className="attendance-session"
                                    role="slider"
                                    tabIndex={0}
                                    aria-label={`${session.device}, connection ${index + 1}`}
                                    aria-valuemin={FROM}
                                    aria-valuemax={TO - length}
                                    aria-valuenow={session.from}
                                    aria-valuetext={`${clock(session.from)} to ${clock(session.to)}`}
                                    style={{ ...span(session), ...inside }}
                                    onPointerDown={(event) => onPointerDown(event, index)}
                                    onPointerMove={onPointerMove}
                                    onPointerUp={onPointerEnd}
                                    onPointerCancel={onPointerEnd}
                                    onKeyDown={(event) => onKeyDown(event, index)}
                                ></span>
                                <span
                                    className={`attendance-times ${timesBefore ? 'is-before' : ''}`}
                                    style={{ '--from': percentOf(session.from), '--to': percentOf(session.to) }}
                                    aria-hidden="true"
                                >
                                    {clock(session.from)}–{clock(session.to)}
                                </span>
                            </span>
                        </div>
                    );
                })}

                <div className="attendance-row is-counted" aria-hidden="true">
                    <span>Counted</span>
                    <span className="attendance-track">
                        {counted.map((part) => (
                            <span key={part.from} className="attendance-counted" style={span(part)}></span>
                        ))}
                    </span>
                </div>
            </div>

            <figcaption className="figure-foot">
                <span aria-live={touched ? 'polite' : 'off'}>
                    <strong className={`is-${tone}`}>{status}.</strong>{' '}
                    {minutes} of {CLASS_END - CLASS_START} minutes, {Math.round(percent)}%.
                </span>{' '}
                Drag a connection to see what counts.
            </figcaption>
        </figure>
    );
};

export default AttendanceFigure;
