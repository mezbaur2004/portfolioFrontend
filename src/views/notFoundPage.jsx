import React from 'react';
import Link from 'next/link';
import Page from '../components/main/page.jsx';
import Plug, { PLUG_LENGTH } from '../components/main/plug.jsx';

const NotFoundPage = () => (
    <Page className="container missing">
        {/* The cable from the home page, not plugged into anything */}
        <div className="missing-cable" aria-hidden="true">
            <svg viewBox={`${-PLUG_LENGTH} -16 ${PLUG_LENGTH + 1} 32`} width={PLUG_LENGTH + 1} height="32">
                <Plug />
            </svg>
        </div>

        <h1 className="page-title">Nothing is connected here</h1>
        <p className="section-sub">There is no page at this address. It may have moved, or the link may be wrong.</p>
        <Link href="/" className="btn btn-primary">Go to the home page</Link>
    </Page>
);

export default NotFoundPage;
