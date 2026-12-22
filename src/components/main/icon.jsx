import React from 'react';

// The few icons the site uses, drawn on a 24px grid. Decorative: the text or
// aria-label beside them says what they mean.
const shapes = {
    'arrow-right': <path d="M5 12h14M13 6l6 6-6 6" />,
    'arrow-up-right': <path d="M7 17 17 7M8.5 7H17v8.5" />,
    sun: (
        <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1" />
        </>
    ),
    moon: <path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z" />,
    system: (
        <>
            <rect x="3" y="4.5" width="18" height="12" rx="2" />
            <path d="M8.5 20h7M12 16.5V20" />
        </>
    ),
};

const Icon = ({ name }) => (
    <svg className={`icon icon-${name}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        {shapes[name]}
    </svg>
);

export default Icon;
