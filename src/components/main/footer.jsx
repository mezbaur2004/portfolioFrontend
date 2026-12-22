import React from 'react';
import profile from '../../lib/profile.json';
import CurrentYear from './currentYear.jsx';

const Footer = () => (
    <footer className="site-footer">
        <div className="container site-footer-inner">
            <p>
                &copy; <CurrentYear initial={new Date().getFullYear()} /> {profile.name}
            </p>
            <p>{profile.location}</p>
        </div>
    </footer>
);

export default Footer;
