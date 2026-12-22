import React from 'react';

// A row of equal options with a marker that slides to the chosen one.
const Segmented = ({ label, options, value, onChange }) => (
    <div
        className="segmented"
        role="group"
        aria-label={label}
        style={{ '--count': options.length, '--at': options.findIndex((option) => option.value === value) }}
    >
        {options.map((option) => (
            <button
                key={option.value}
                type="button"
                aria-pressed={option.value === value}
                onClick={() => onChange(option.value)}
            >
                {option.label}
            </button>
        ))}
    </div>
);

export default Segmented;
