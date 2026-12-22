import React from 'react';
import { WIRES } from '../../others/cable.js';

// The end of a network cable: a boot, then a clear plug that shows the eight
// wires in order and their gold contacts. Drawn with its tip at 0,0 and the
// cable leaving to the left at x = -PLUG_LENGTH.
export const PLUG_LENGTH = 70;

const Plug = () => (
    <>
        <path className="plug-boot" d="M-72 -6h8c7 0 9-6 16-6h12V12h-12c-7 0-9-6-16-6h-8z" />
        <path className="plug-shine" d="M-72 -4.5h8c7 0 9-6 16-6h8" />
        <path className="plug-ridges" d="M-59 -6v12M-53 -9v18M-47 -11v22" />
        <rect className="plug-back" x="-40" y="-14" width="40" height="28" rx="2.5" />
        {WIRES.map(({ colour, striped }, index) => {
            const y = (index - (WIRES.length - 1) / 2) * 3.1;

            return (
                <g key={index}>
                    {striped && <path className="plug-white" d={`M-38 ${y}h28`} />}
                    <path
                        className="plug-wire"
                        d={`M-38 ${y}h28`}
                        stroke={`var(--wire-${colour})`}
                        strokeDasharray={striped ? '4 3' : undefined}
                    />
                    <path className="plug-pin" d={`M-11 ${y}h8.5`} />
                </g>
            );
        })}
        <rect className="plug-shell" x="-40" y="-14" width="40" height="28" rx="2.5" />
    </>
);

export default Plug;
