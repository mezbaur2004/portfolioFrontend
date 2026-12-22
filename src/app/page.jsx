import person from '../others/person.js';
import HomePage from '../views/homePage.jsx';

export const metadata = { alternates: { canonical: '/' } };

const Page = () => (
    <>
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }}
        />
        <HomePage />
    </>
);

export default Page;
