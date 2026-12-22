'use client';

import React, { useState } from 'react';
import { usePlayOnce } from '../../others/motion.js';
import Segmented from './segmented.jsx';

// What the payment middleware does with each case, as described and tested in
// its repository. A step goes from one lane to another; every case has the
// same number of steps so the figure keeps its height.
const SHOPIFY = 0;
const MIDDLEWARE = 1;
const GATEWAY = 2;

const checkout = { from: SHOPIFY, to: MIDDLEWARE, label: 'Checkout' };
const draft = { from: MIDDLEWARE, to: SHOPIFY, label: 'Create draft order' };
const start = { from: MIDDLEWARE, to: GATEWAY, label: 'Start payment' };
const notify = { from: GATEWAY, to: MIDDLEWARE, label: 'Payment notification' };
const verify = { from: MIDDLEWARE, to: GATEWAY, both: true, label: 'Verify payment' };
const complete = { from: MIDDLEWARE, to: SHOPIFY, label: 'Mark order paid', tone: 'good' };

const cases = [
    {
        value: 'paid',
        label: 'Paid',
        steps: [checkout, draft, start, notify, verify, complete],
        tone: 'good',
        result: 'Order paid.',
        detail: 'Only after the gateway itself has confirmed the payment.',
    },
    {
        value: 'twice',
        label: 'Notified twice',
        steps: [
            start,
            notify,
            verify,
            complete,
            { ...notify, label: 'Notified again' },
            { from: MIDDLEWARE, to: GATEWAY, label: 'OK, already paid' },
        ],
        tone: 'good',
        result: 'Paid once.',
        detail: 'A repeated notification is acknowledged and changes nothing.',
    },
    {
        value: 'wrong',
        label: 'Wrong amount',
        steps: [
            checkout,
            draft,
            start,
            notify,
            { ...verify, label: 'Amount differs', tone: 'warn' },
            { ...draft, label: 'Delete draft order', tone: 'warn' },
        ],
        tone: 'warn',
        result: 'No order.',
        detail: 'The amount the gateway confirms has to match the order.',
    },
];

const STEP = 380;
const DURATION = 6 * STEP + 700;

const PaymentFlow = () => {
    const { ref, phase, play } = usePlayOnce(DURATION);
    const [value, setValue] = useState('paid');
    const current = cases.find((item) => item.value === value);

    const choose = (next) => {
        setValue(next);
        play();
    };

    return (
        <figure ref={ref} className="figure flow" data-phase={phase} style={{ '--step': `${STEP}ms` }}>
            <div className="figure-head">
                <Segmented label="Payment case" options={cases} value={value} onChange={choose} />
            </div>

            <div>
                <p className="flow-lanes" aria-hidden="true">
                    <span>Shopify</span>
                    <span>Middleware</span>
                    <span>SSLCommerz</span>
                </p>

                {/* Remounted for every case, so the steps play from the top */}
                <ol className="flow-steps" key={value}>
                    {current.steps.map((step, index) => (
                        <li
                            key={step.label}
                            className={`flow-step ${step.tone ? `is-${step.tone}` : ''}`}
                            data-dir={step.to > step.from ? 'right' : 'left'}
                            style={{ '--lane': Math.min(step.from, step.to), '--i': index }}
                        >
                            <span className="flow-label">{step.label}</span>
                            <span className={`flow-arrow ${step.both ? 'is-both' : ''}`} aria-hidden="true"></span>
                        </li>
                    ))}
                </ol>
            </div>

            <figcaption className="figure-foot">
                <strong className={`is-${current.tone}`}>{current.result}</strong> {current.detail}
            </figcaption>
        </figure>
    );
};

export default PaymentFlow;
