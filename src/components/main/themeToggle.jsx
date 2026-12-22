'use client';

import React from 'react';
import useTheme from '../../others/useTheme.js';
import Icon from './icon.jsx';

const options = [
    { value: 'light', label: 'Light', icon: 'sun' },
    { value: 'dark', label: 'Dark', icon: 'moon' },
    { value: 'system', label: 'System', icon: 'system' },
];

// The sliding marker is placed by CSS from data-theme-pref on <html>, so it is
// already in the right position before React has loaded.
const ThemeToggle = () => {
    const { preference, setPreference } = useTheme();

    return (
        <div className="theme-toggle" role="group" aria-label="Colour theme">
            {options.map((option) => (
                <button
                    key={option.value}
                    type="button"
                    className="theme-option"
                    data-option={option.value}
                    aria-pressed={preference === option.value}
                    aria-label={`${option.label} theme`}
                    title={`${option.label} theme`}
                    onClick={() => setPreference(option.value)}
                >
                    <Icon name={option.icon} />
                </button>
            ))}
        </div>
    );
};

export default ThemeToggle;
