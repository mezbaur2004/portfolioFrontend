import React from 'react';
import projects from '../lib/projects.json';
import Contact from '../components/main/contact.jsx';
import Page from '../components/main/page.jsx';
import Project from '../components/main/project.jsx';

const AllProjects = () => (
    <Page>
        <div className="container page-head">
            <h1 className="page-title">All projects</h1>
        </div>

        <div className="container project-grid">
            {projects.map((project) => (
                <Project key={project.title} project={project} heading="h2" />
            ))}
        </div>

        <Contact />
    </Page>
);

export default AllProjects;
