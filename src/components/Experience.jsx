import { portfolioData } from '../data/portfolio';

export default function Experience() {
    return (
        <section id="experience" className="section-shell">
            <p className="eyebrow">Experience & community</p>
            <h2 className="section-heading">Building teams and mobile products</h2>

            <div className="timeline">
                {portfolioData.experience.map((job) => (
                    <article key={job.company} className="timeline-item">
                        <div className="timeline-heading">
                            <div>
                                <h3>{job.title}</h3>
                                <p>{job.company} <span aria-hidden="true">·</span> {job.location}</p>
                            </div>
                            <time className="timeline-date">{job.period}</time>
                        </div>

                        <ul className="responsibility-list">
                            {job.responsibilities.map((responsibility) => (
                                <li key={responsibility}>{responsibility}</li>
                            ))}
                        </ul>
                    </article>
                ))}

                {portfolioData.community.map((item) => (
                    <article key={item.title} className="timeline-item">
                        <div className="timeline-heading">
                            <div>
                                <h3>{item.title}</h3>
                                <p>{item.organization}</p>
                            </div>
                            <span className="timeline-date">Community & learning</span>
                        </div>
                        <p className="section-copy">{item.details}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
