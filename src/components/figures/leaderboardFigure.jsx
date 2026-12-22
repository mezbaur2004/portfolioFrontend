'use client';

import React, { useState } from 'react';
import { usePlayOnce } from '../../others/motion.js';

// The leaderboard plugin's default points: 2 per mark, 1 per mark for an
// assignment handed in late. Students with equal points share a rank.
const PER_MARK = 2;
const PER_MARK_LATE = 1;

const students = [
    { name: 'You', quiz: 18, essay: 17 },
    { name: 'Student B', quiz: 17, essay: 16 },
    { name: 'Student C', quiz: 15, essay: 18 },
    { name: 'Student D', quiz: 14, essay: 15 },
];

const ordinal = ['1st', '2nd', '3rd', '4th'];

const LeaderboardFigure = () => {
    const { ref, phase } = usePlayOnce(1200);
    const [late, setLate] = useState(false);
    const [touched, setTouched] = useState(false);

    const rows = students.map((student, index) => {
        const quiz = student.quiz * PER_MARK;
        const essay = student.essay * (late && index === 0 ? PER_MARK_LATE : PER_MARK);
        return { ...student, quiz, essay, points: quiz + essay };
    });
    const best = Math.max(...rows.map((row) => row.points));
    const rankOf = (row) => 1 + rows.filter((other) => other.points > row.points).length;
    const placeOf = (row, index) => rows.filter((other, position) => (
        other.points > row.points || (other.points === row.points && position < index)
    )).length;
    const you = rows[0];

    const toggle = () => {
        setTouched(true);
        setLate((value) => !value);
    };

    return (
        <figure ref={ref} className="figure board" data-phase={phase}>
            <div className="figure-head">
                <button type="button" className="switch" role="switch" aria-checked={late} onClick={toggle}>
                    Hand in your essay late
                </button>
                <p className="board-key" aria-hidden="true">
                    <span className="is-quiz">Quiz</span>
                    <span className="is-essay">Essay</span>
                </p>
            </div>

            <ul className="board-rows" style={{ '--rows': rows.length }}>
                {rows.map((row, index) => (
                    <li
                        key={row.name}
                        className={`board-row ${index === 0 ? 'is-you' : ''}`}
                        style={{ '--place': placeOf(row, index), '--i': index }}
                    >
                        <span className="board-rank">{rankOf(row)}</span>
                        <span>{row.name}</span>
                        <span className="board-bar" aria-hidden="true">
                            <span className="is-quiz" style={{ width: `${(row.quiz / best) * 100}%` }}></span>
                            <span className="is-essay" style={{ width: `${(row.essay / best) * 100}%` }}></span>
                        </span>
                        <span className="board-points">
                            {row.points}
                            <span className="visually-hidden"> points</span>
                        </span>
                    </li>
                ))}
            </ul>

            <figcaption className="figure-foot">
                <span aria-live={touched ? 'polite' : 'off'}>
                    <strong className={late ? 'is-warn' : 'is-good'}>{ordinal[rankOf(you) - 1]} place.</strong>{' '}
                    {late
                        ? 'Late work earns 1 point per mark instead of 2.'
                        : 'Every mark is worth 2 points when the work is on time.'}
                </span>
            </figcaption>
        </figure>
    );
};

export default LeaderboardFigure;
