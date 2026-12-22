import React from 'react';
import Link from 'next/link';
import projects from '../../lib/projects.json';
import Icon from './icon.jsx';
import Project from './project.jsx';

const FEATURED = 4;

const Projects = () => (
    <section id="projects" className="section">
        <div className="container">
            <h2 className="section-title">Projects</h2>

            <div className="project-rows">
                {projects.slice(0, FEATURED).map((project) => (
                    <Project key={project.title} project={project} />
                ))}
            </div>

            {projects.length > FEATURED && (
                <Link href="/all-projects" className="btn btn-quiet projects-more">
                    All {projects.length} projects <Icon name="arrow-right" />
                </Link>
            )}
        </div>
    </section>
);

export default Projects;
