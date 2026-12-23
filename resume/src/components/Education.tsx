import { Fragment } from 'react';
import type { Education as EducationType } from '../data';

export default function Education({ education }: { education: EducationType[] }) {
    // Degrees share one line. A school is named after the last degree earned there.
    return (
        <section className="r-section">
            <h2 className="r-heading">Education</h2>
            <p className="r-body">
                {education.map((edu, index) => (
                    <Fragment key={index}>
                        {index > 0 && ' · '}
                        <strong className="r-degree">{[edu.degree, edu.major].filter(Boolean).join(' ')}</strong>
                        {edu.year && ` (${edu.year})`}
                        {edu.school && education[index + 1]?.school !== edu.school && ` · ${edu.school}`}
                    </Fragment>
                ))}
            </p>
        </section>
    );
}
