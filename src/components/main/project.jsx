import React from 'react';
import { deriveTech } from '../../others/tech.js';
import { externalProps } from '../../others/links.js';
import figures from '../figures/index.js';
import Icon from './icon.jsx';

// One project: its text, and either a working figure (`figure`) or a
// screenshot (`image`). Placed by the list around it: side by side on the
// home page, stacked in the grid of all projects. `heading` is the title's
// level on that page; `brief` shows the short summary instead of the detail.
const Project = ({ project, heading: Heading = 'h3', brief = false }) => {
    const tech = deriveTech(project);
    const Figure = figures[project.figure];
    const links = [
        project.link && { url: project.link, label: project.linkLabel || 'Live site' },
        project.gitHubLink && { url: project.gitHubLink, label: project.gitHubLabel || 'Source' },
    ].filter(Boolean);

    return (
        <article className="project">
            <div>
                <Heading className="project-title">{project.title}</Heading>
                <p className="project-desc">{(brief && project.summary) || project.description}</p>
                {tech.length > 0 && <p className="project-tech">{tech.join(', ')}</p>}
                {project.note && <p className="project-note">{project.note}</p>}

                {links.length > 0 && (
                    <p className="project-links">
                        {links.map((link) => (
                            <a key={link.url} className="link" href={link.url} {...externalProps(link.url)}>
                                {link.label}
                                <span className="visually-hidden"> of {project.title}</span>
                                <Icon name="arrow-up-right" />
                            </a>
                        ))}
                    </p>
                )}
            </div>

            {(Figure || project.image) && (
                <div className="project-visual">
                    {Figure ? <Figure /> : (
                        <img
                            src={project.image}
                            alt={`${project.title}, screenshot`}
                            className="project-image"
                            width="1280"
                            height="800"
                            loading="lazy"
                            decoding="async"
                        />
                    )}
                </div>
            )}
        </article>
    );
};

export default Project;
