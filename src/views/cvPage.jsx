import React from 'react';
import profile from '../lib/profile.json';
import Icon from '../components/main/icon.jsx';
import Page from '../components/main/page.jsx';
import { externalProps } from '../others/links.js';

const { cvLink, cvPages } = profile;

// The CV as pictures of its pages, because some browsers download a PDF
// instead of showing it, whatever the site asks for. The low priority keeps
// Next from loading them on every page that links here.
const CvPage = () => (
    <Page>
        <div className="container cv">
            <div className="cv-head">
                <h1 className="page-title">CV</h1>
                <div className="cv-actions">
                    <a className="btn btn-primary" href={cvLink} download>Download PDF</a>
                    <a className="link" href={cvLink} {...externalProps(cvLink)}>
                        Open PDF <Icon name="arrow-up-right" />
                    </a>
                </div>
            </div>

            <div className="cv-pages">
                {cvPages.map((page, index) => (
                    <img
                        key={page}
                        src={page}
                        alt={`CV, page ${index + 1} of ${cvPages.length}. The PDF has it as text.`}
                        width="1700"
                        height="2200"
                        fetchPriority="low"
                    />
                ))}
            </div>
        </div>
    </Page>
);

export default CvPage;
