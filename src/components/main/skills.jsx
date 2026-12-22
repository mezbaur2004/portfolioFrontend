import React from 'react';
import skillGroups from '../../lib/skills.json';

// Each group stores its items as one comma-separated string in skills.json;
// split for display only, so the data file stays the source of truth.
const toItems = (text) => text.split(',').map((item) => item.trim()).filter(Boolean);

const Skills = () => (
    <section id="skills" className="section">
        <div className="container split">
            <h2 className="section-title">Skills</h2>

            <div className="skill-groups">
                {skillGroups.map((group) => (
                    <div key={group.title} className="skill-group">
                        <h3 className="skill-title">{group.title}</h3>
                        <ul>
                            {toItems(group.text).map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default Skills;
