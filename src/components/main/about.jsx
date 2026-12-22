import React from 'react';
import profile from '../../lib/profile.json';

const About = () => (
    <section id="about" className="section">
        <div className="container split">
            <h2 className="section-title">About</h2>

            <div className="about-text">
                {profile.summary.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                ))}
            </div>
        </div>
    </section>
);

export default About;
