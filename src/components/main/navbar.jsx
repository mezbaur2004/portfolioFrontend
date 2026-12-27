'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import useActiveSection from '../../others/useActiveSection.js';
import BrandMark from './brandMark.jsx';
import ThemeToggle from './themeToggle.jsx';

// Same order as the sections on the home page.
const sections = [
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
];

// The menu: the sections, then the CV, which is a page of its own.
const links = [...sections, { id: 'cv', label: 'CV', href: '/cv' }];

// 'top' is the hero: no link is marked while it is what you see.
const sectionIds = ['top', ...sections.map((section) => section.id)];

// The link each of the other pages belongs to
const pages = { '/all-projects': 'projects', '/contact': 'contact', '/cv': 'cv' };

// One header for every page, rendered by the root layout so it stays in place
// between them. On the home page the links scroll to a section and follow the
// scroll position; elsewhere they lead back to that section of the home page.
//
// Section links go through next/link rather than plain anchors: a plain hash
// link adds a history entry the Next router knows nothing about, and pressing
// Back onto it from another page would change the URL but not the page.
const Navbar = () => {
    const pathname = usePathname();
    const isHome = pathname === '/';
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const menuButton = useRef(null);
    const [section, follow] = useActiveSection(isHome ? sectionIds : []);
    const active = isHome ? section : pages[pathname];

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        if (!open) return undefined;

        const onKey = (event) => {
            if (event.key !== 'Escape') return;
            setOpen(false);
            menuButton.current?.focus();
        };
        const onPointer = (event) => {
            if (!event.target.closest('.site-header')) setOpen(false);
        };

        window.addEventListener('keydown', onKey);
        window.addEventListener('pointerdown', onPointer);
        return () => {
            window.removeEventListener('keydown', onKey);
            window.removeEventListener('pointerdown', onPointer);
        };
    }, [open]);

    const renderLinks = (className) => links.map((link) => (
        <Link
            key={link.id}
            href={link.href ?? (isHome ? `#${link.id}` : `/#${link.id}`)}
            className={className}
            aria-current={active === link.id ? (isHome ? 'location' : 'page') : undefined}
            onClick={() => {
                setOpen(false);
                if (!link.href) follow(link.id);
            }}
        >
            {link.label}
        </Link>
    ));

    return (
        <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
            <div className="container site-header-inner">
                <Link href={isHome ? '#top' : '/'} className="brand" onClick={() => setOpen(false)}>
                    <BrandMark />
                    Rafi
                    <span className="visually-hidden">, {isHome ? 'top of page' : 'home page'}</span>
                </Link>

                <nav className="nav-desktop" aria-label="Main">
                    {renderLinks('nav-link')}
                </nav>

                <div className="header-actions">
                    <ThemeToggle />

                    <button
                        type="button"
                        ref={menuButton}
                        className="nav-toggle"
                        aria-expanded={open}
                        aria-controls="mobile-nav"
                        aria-label={open ? 'Close menu' : 'Open menu'}
                        onClick={() => setOpen((value) => !value)}
                    >
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>

            <div className="nav-mobile" id="mobile-nav" inert={!open}>
                <nav className="container nav-mobile-inner" aria-label="Main">
                    {renderLinks('nav-mobile-link')}
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
