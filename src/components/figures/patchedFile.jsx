'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { usePlayOnce } from '../../others/motion.js';

// Real code: the first patch in the pack (local_zoomcustom, 001-period-grading)
// and the lines of the Zoom plugin it is inserted between.
const before = [
    '        $durations[$userid] = $record->duration;',
    '    }',
    '}',
    '',
];

const patch = [
    '// BEGIN local_zoomcustom:001-period-grading r1',
    "if (class_exists('\\local_zoomcustom\\hook')) {",
    '    \\local_zoomcustom\\hook::period_durations(',
    '        $zoomrecord, $records,',
    '        $meetingduration, $durations);',
    '}',
    '// END local_zoomcustom:001-period-grading r1',
    '',
];

const after = [
    '// Used to count the number of users being graded.',
    '$graded = 0;',
];

// What the plugin does, in order, before a file changes on disk
const work = {
    apply: ['Finding the one matching anchor', 'Checking the PHP syntax', 'Backing up the original', 'Replacing the file'],
    restore: ['Checking the backup against its hash', 'Writing the original back'],
};

const STEP = 420;

const Lines = ({ lines, added = false }) => lines.map((line, index) => (
    <span key={index} className={`code-line ${added ? 'is-added' : ''} ${line.startsWith('//') ? 'is-comment' : ''}`}>
        {line || ' '}
    </span>
));

const PatchedFile = () => {
    const { ref, phase } = usePlayOnce(STEP);
    const timer = useRef(0);
    const [active, setActive] = useState(true);
    const [task, setTask] = useState(null);
    const [touched, setTouched] = useState(false);

    const run = useCallback((name) => {
        clearTimeout(timer.current);

        const next = (step) => {
            if (step < work[name].length) {
                setTask({ name, step });
                timer.current = setTimeout(() => next(step + 1), STEP);
                return;
            }
            setTask(null);
            setActive(name === 'apply');
        };
        next(0);
    }, []);

    // Starts as the untouched file and patches itself once on screen.
    useEffect(() => {
        if (phase === 'armed') setActive(false);
        if (phase === 'playing') run('apply');
    }, [phase, run]);

    useEffect(() => () => clearTimeout(timer.current), []);

    const press = () => {
        setTouched(true);
        run(active ? 'restore' : 'apply');
    };

    return (
        <figure ref={ref} className="figure patch" data-active={active}>
            <div className="figure-head">
                <p className="patch-file">get_meeting_reports.php</p>
                <button
                    type="button"
                    className="btn btn-quiet btn-small"
                    disabled={Boolean(task)}
                    onClick={press}
                >
                    {active ? 'Roll back' : 'Apply patch'}
                </button>
            </div>

            <pre className="code" role="region" aria-label="PHP code around the patch" tabIndex={0}>
                <code>
                    <Lines lines={before} />
                    <span className="code-patch" inert={!active}>
                        <span><Lines lines={patch} added /></span>
                    </span>
                    <Lines lines={after} />
                </code>
            </pre>

            <figcaption className="figure-foot" aria-live={touched ? 'polite' : 'off'}>
                {task ? (
                    <>{work[task.name][task.step]}…</>
                ) : active ? (
                    <><strong className="is-good">Active.</strong> The original is backed up and can be restored.</>
                ) : (
                    <><strong>Not applied.</strong> The file is exactly as the plugin ships it.</>
                )}
            </figcaption>
        </figure>
    );
};

export default PatchedFile;
