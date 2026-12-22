'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import profile from '../../lib/profile.json';
import { externalProps, readableUrl } from '../../others/links.js';
import ContactCable from './contactCable.jsx';
import Icon from './icon.jsx';

// Where an address may break on a narrow screen: after @ and /
const breakable = (address) => address.split(/(?<=[@/])/).map((part) => (
    <React.Fragment key={part}>{part}<wbr /></React.Fragment>
));

const Contact = () => {
    const [active, setActive] = useState(0);
    const [linked, setLinked] = useState(null);

    return (
        <section id="contact" className="section">
            <div className="container">
                <div className="contact">
                    <div className="contact-intro">
                        <h2 className="section-title">Get in touch</h2>
                        <p className="section-sub">Send a message through the form, or reach me on any of these.</p>
                        <Link href="/contact" className="btn btn-primary">Send a message</Link>
                    </div>

                    <ContactCable active={active} onLink={setLinked} />

                    <ul className="ports">
                        {profile.socials.map((social, index) => (
                            <li key={social.label} className={`port ${linked === index ? 'is-linked' : ''}`}>
                                <a
                                    href={social.url}
                                    className="port-link"
                                    onPointerEnter={() => setActive(index)}
                                    onFocus={() => setActive(index)}
                                    {...externalProps(social.url)}
                                >
                                    <span className="port-label">{social.label}</span>
                                    <span className="port-address">{breakable(social.display || readableUrl(social.url))}</span>
                                    <Icon name="arrow-up-right" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default Contact;
