import React from 'react';

// </> in a small tile. The favicon (src/app/icon.svg) and the Apple touch icon
// (src/app/apple-icon.png) are the two brackets alone, which stay clear at 16px.
const BrandMark = () => (
    <svg className="brand-mark" viewBox="0 0 28 28" aria-hidden="true" focusable="false">
        <rect x="0.5" y="0.5" width="27" height="27" rx="6.5" />
        <path className="brand-open" d="M9.5 10 5.5 14l4 4" />
        <path d="m15.75 8.5-3.5 11" />
        <path className="brand-close" d="m18.5 10 4 4-4 4" />
    </svg>
);

export default BrandMark;
