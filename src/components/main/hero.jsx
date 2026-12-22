import React from 'react';
import Link from 'next/link';
import profile from '../../lib/profile.json';
import experience from '../../lib/experience.json';
import { externalProps } from '../../others/links.js';
import { WIRES, wirePath } from '../../others/cable.js';
import Icon from './icon.jsx';

// The current role, if any, under the name: "Software Engineer at Pedago
// Academy, Dhaka". Comes from experience.json, so it updates with the data; an
// optional heroRole sets the title shown here without changing the job's
// title in the Experience section.
const current = experience.find((job) => /present/i.test(job.period));
const role = current
    ? `${current.heroRole || current.role} at ${current.company}`
    : `${profile.role}, ${profile.location}`;

// The headline breaks before its accent word, so the line that names the
// integrations is the one resting on the cable.
const { text: headline, accent } = profile.headline;
const at = accent ? headline.indexOf(accent) : -1;
const start = at === -1 ? headline : headline.slice(0, at);
const end = at === -1 ? '' : headline.slice(at);

// Height of one row of the stack. The wires are drawn to land on the rows, so
// the CSS reads it from here (--row).
const ROW = 42;
const stack = profile.techStack;

const quickLinks = profile.socials.filter(({ label }) => ['GitHub', 'LinkedIn'].includes(label));

const Wire = ({ index }) => {
    const { striped } = WIRES[index % WIRES.length];
    const path = wirePath(index, stack.length, ROW);

    return (
        <svg
            className="wire"
            viewBox={`0 0 100 ${ROW * stack.length}`}
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
            style={{ zIndex: Math.min(index, stack.length - 1 - index) }}
        >
            {striped && <path className="wire-edge" d={path} />}
            {striped && <path className="wire-white" d={path} />}
            <path className={striped ? 'wire-band' : 'wire-solid'} d={path} />
            <path className="wire-signal" d={path} />
        </svg>
    );
};

const Hero = () => (
    <section id="top" className="hero">
        <div className="container">
            <div className="hero-grid">
                <div className="hero-byline">
                    <img
                        src={profile.photo}
                        alt={profile.name}
                        width="52"
                        height="52"
                        fetchPriority="low"
                        className="hero-photo"
                    />
                    <div>
                        <h1 className="hero-name">{profile.name}</h1>
                        <p className="hero-role">{role}</p>
                    </div>
                </div>

                <p className="hero-headline">
                    {start}
                    {end && <span className="hero-headline-end">{end}</span>}
                </p>

                <span className="hero-cable" aria-hidden="true"></span>

                <p className="hero-intro">{profile.intro}</p>

                <ul className="hero-proof">
                    {profile.proof.map(({ text, url }) => (
                        <li key={text}>
                            {url ? (
                                <a className="link" href={url} {...externalProps(url)}>
                                    {text}
                                    <Icon name="arrow-up-right" />
                                </a>
                            ) : text}
                        </li>
                    ))}
                </ul>

                <div className="hero-actions">
                    <div className="hero-buttons">
                        <Link href="/contact" className="btn btn-primary">Get in touch</Link>
                        <a className="btn btn-quiet" href={profile.cvLink} {...externalProps(profile.cvLink)}>
                            View CV
                        </a>
                    </div>
                    <div className="hero-links">
                        {quickLinks.map((social) => (
                            <a key={social.label} href={social.url} className="link" {...externalProps(social.url)}>
                                {social.label}
                            </a>
                        ))}
                    </div>
                </div>

                <ul
                    className="loom"
                    aria-label="Core stack"
                    style={{ '--rows': stack.length, '--row': `${ROW}px` }}
                >
                    {stack.map((tech, index) => (
                        <li
                            key={tech}
                            className="loom-row"
                            style={{ '--wire': `var(--wire-${WIRES[index % WIRES.length].colour})`, '--i': index }}
                        >
                            <Wire index={index} />
                            <span className="loom-label">{tech}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </section>
);

export default Hero;
