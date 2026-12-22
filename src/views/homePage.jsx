import React from 'react';
import About from '../components/main/about.jsx';
import Contact from '../components/main/contact.jsx';
import Hero from '../components/main/hero.jsx';
import Page from '../components/main/page.jsx';
import Professional from '../components/main/professional.jsx';
import Projects from '../components/main/projects.jsx';
import Skills from '../components/main/skills.jsx';

const HomePage = () => (
    <Page>
        <Hero />
        <Projects />
        <Professional />
        <Skills />
        <About />
        <Contact />
    </Page>
);

export default HomePage;
