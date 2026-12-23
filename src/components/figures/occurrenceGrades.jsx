'use client';

import React, { useState } from 'react';
import { usePlayOnce } from '../../others/motion.js';
import Segmented from './segmented.jsx';

// A weekly class worth 10 marks, held four times. Before the fix only
// the first class gives marks. With it every occurrence is graded by the share
// of it attended, and the activity's grade and maximum grow with each one.
const WORTH = 10;
const classes = [
    { name: 'Week 1', attended: 100 },
    { name: 'Week 2', attended: 80 },
    { name: 'Week 3', attended: 0 },
    { name: 'Week 4', attended: 90 },
];

const grades = classes.map(({ attended }) => (attended / 100) * WORTH);
const total = grades.reduce((sum, grade) => sum + grade, 0);

const versions = [
    { value: 'before', label: 'Before' },
    { value: 'after', label: 'With the fix' },
];

const OccurrenceGrades = () => {
    const { ref, phase } = usePlayOnce(600);
    const [version, setVersion] = useState('after');
    const [touched, setTouched] = useState(false);
    const fixed = version === 'after';

    const choose = (next) => {
        setTouched(true);
        setVersion(next);
    };

    return (
        <figure ref={ref} className="figure grades" data-phase={phase} data-fixed={fixed}>
            <div className="figure-head">
                <Segmented label="Version of the plugin" options={versions} value={version} onChange={choose} />
            </div>

            <ul className="grades-chart">
                {classes.map(({ name, attended }, index) => (
                    <li
                        key={name}
                        className={`grades-class ${attended ? '' : 'is-missed'}`}
                        style={{ '--attended': attended, '--i': index }}
                    >
                        <span className="grades-bar">
                            <span className="grades-share">{attended ? `${attended}%` : 'Missed'}</span>
                        </span>
                        <span className="grades-name">{name}</span>
                        <span className="grades-mark">
                            {/* The first class has the same mark in both versions */}
                            {index > 0 && <span aria-hidden={fixed}>No marks</span>}
                            <span aria-hidden={index > 0 && !fixed}>{grades[index]} of {WORTH}</span>
                        </span>
                    </li>
                ))}
            </ul>

            <figcaption className="figure-foot">
                <span aria-live={touched ? 'polite' : 'off'}>
                    {fixed ? (
                        <><strong className="is-good">{total} of {classes.length * WORTH}.</strong> Each class adds its own grade.</>
                    ) : (
                        <><strong className="is-warn">{grades[0]} of {WORTH}.</strong> Only the first class counts.</>
                    )}
                </span>
            </figcaption>
        </figure>
    );
};

export default OccurrenceGrades;
