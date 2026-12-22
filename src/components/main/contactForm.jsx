'use client';

import React, { useEffect, useRef, useState } from 'react';
import emailjs from 'emailjs-com';
import Link from 'next/link';
import profile from '../../lib/profile.json';
import { externalProps, readableUrl } from '../../others/links.js';

const emptyForm = { name: '', email: '', message: '' };
const linkedIn = profile.socials.find((social) => social.label === 'LinkedIn');

const ContactForm = () => {
    const [formData, setFormData] = useState(emptyForm);
    const [status, setStatus] = useState('idle');
    const sentHeading = useRef(null);

    // The form is replaced when the message is sent, so take the keyboard and
    // screen reader along instead of dropping them at the top of the page.
    useEffect(() => {
        if (status === 'sent') sentHeading.current.focus();
    }, [status]);

    const handleChange = (event) => {
        setFormData({ ...formData, [event.target.name]: event.target.value });
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setStatus('sending');

        const combinedMessage = `
            Name: ${formData.name}
            Email: ${formData.email}
            Message: ${formData.message}
        `;

        emailjs
            .send(
                'service_3frv55p',
                'template_zdrp7ii',
                { name: formData.name, email: formData.email, message: combinedMessage },
                'm2FbwP8KXotwIWMDa',
            )
            .then(() => {
                setFormData(emptyForm);
                setStatus('sent');
            })
            .catch(() => setStatus('error'));
    };

    return (
        <div className="container message">
            <div>
                <h1 className="page-title">Send a message</h1>
                <p className="section-sub">Fill in the form and it lands straight in my inbox.</p>

                <ul className="message-links">
                    {profile.socials.map((social) => (
                        <li key={social.label}>
                            <span>{social.label}</span>
                            <a className="link" href={social.url} {...externalProps(social.url)}>
                                {social.display || readableUrl(social.url)}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            {status === 'sent' ? (
                <div className="message-panel message-sent">
                    <img src={profile.photo} alt="" width="120" height="120" />
                    <h2 ref={sentHeading} tabIndex={-1}>Message sent</h2>
                    <p>Thanks for reaching out. I&apos;ll get back to you as soon as I can.</p>
                    <div className="message-actions">
                        <Link href="/" className="btn btn-primary">Back to the home page</Link>
                        <button type="button" className="btn btn-quiet" onClick={() => setStatus('idle')}>
                            Send another
                        </button>
                    </div>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="message-panel message-form">
                    <div className="field">
                        <label htmlFor="name">Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            autoComplete="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="field">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            autoComplete="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="field is-wide">
                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            rows="7"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>

                    <div className="message-submit is-wide">
                        <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                            {status === 'sending' ? 'Sending…' : 'Send message'}
                        </button>

                        {status === 'error' && (
                            <p className="form-error" role="alert">
                                That didn&apos;t send. Please try again, or reach me on{' '}
                                <a href={linkedIn.url} {...externalProps(linkedIn.url)}>LinkedIn</a>.
                            </p>
                        )}
                    </div>
                </form>
            )}
        </div>
    );
};

export default ContactForm;
