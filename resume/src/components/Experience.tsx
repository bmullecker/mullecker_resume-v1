import type { Experience as ExperienceType } from '../data';

export default function Experience({ experience }: { experience: ExperienceType[] }) {
    return (
        <section className="r-section">
            <h2 className="r-heading">Professional Experience</h2>
            <div className="r-body">
                {experience.map((job, index) => (
                    <div key={index} className="r-job">
                        <div className="r-job-head">
                            <h3>{job.role} <i>at {job.company}</i></h3>
                            <span>{job.date}</span>
                        </div>
                        <ul>
                            {job.responsibilities.map((req, i) => (
                                <li key={i} dangerouslySetInnerHTML={{ __html: `• ${req}` }} />
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}
