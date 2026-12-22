import React from 'react';

// A cable opening into its wires. The same drawing, on its own, is the
// favicon (src/app/icon.svg).
const BrandMark = () => (
    <svg className="brand-mark" viewBox="0 0 30 20" aria-hidden="true" focusable="false">
        <path d="M10 10C19 10 15 3 24 3h4" stroke="var(--wire-orange)" />
        <path d="M10 10h18" stroke="var(--wire-green)" />
        <path d="M10 10c9 0 5 7 14 7h4" stroke="var(--wire-brown)" />
        <path d="M3 10h9" stroke="var(--blue-light)" strokeWidth="5.5" />
    </svg>
);

export default BrandMark;
