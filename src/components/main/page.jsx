import React, { ViewTransition } from 'react';

// The content of a route, between the header and footer that every page
// shares. Changing route fades from one to the other; the header stays put.
const Page = ({ children, className }) => (
    <ViewTransition enter="page" exit="page" default="none">
        <main className={className}>{children}</main>
    </ViewTransition>
);

export default Page;
