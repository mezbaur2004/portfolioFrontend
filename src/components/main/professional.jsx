import React from 'react';
import education from '../../lib/education.json';
import experiences from '../../lib/experience.json';

// Work, then education. Both belong to the Experience link in the header.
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

        <div className="container split education">
            <h2 className="section-title">Education</h2>

            <ul>
                {education.map((course) => (
                    <li key={course.qualification}>
                        <div className="job-head">
                            <h3 className="job-role">{course.qualification}</h3>
                            <p className="job-period">{course.period}</p>
                        </div>
                        <p className="job-company">{course.subject}, {course.school}</p>
                    </li>
                ))}
            </ul>
        </div>
    </section>
);

export default Professional;
