import React from 'react';
import experiences from '../../lib/experience.json';

const Professional = () => (
    <section id="experience" className="section">
        <div className="container split">
            <h2 className="section-title">Experience</h2>

            <ol className="jobs">
                {experiences.map((experience) => (
                    <li key={`${experience.role} ${experience.company}`} className="job">
                        <div className="job-head">
                            <h3 className="job-role">{experience.role}</h3>
                            <p className="job-period">{experience.period}</p>
                        </div>
                        <p className="job-company">{experience.company}</p>
                        <p className="job-summary">{experience.description}</p>

                        <ul className="job-list">
                            {experience.highlights.map((highlight) => (
                                <li key={highlight}>{highlight}</li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ol>
        </div>
    </section>
);

export default Professional;
