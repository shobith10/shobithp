import { portfolioData } from '../data/portfolio';

export default function Skills() {
    return (
        <section id="skills" className="section-shell">
            <p className="eyebrow">Technical skills</p>
            <h2 className="section-heading">A mobile-first engineering toolkit</h2>
            <div className="skill-groups">
                {portfolioData.skills.groups.map((group) => (
                    <article className="skill-group" key={group.title}>
                        <h3>{group.title}</h3>
                        <ul className="tag-list">
                            {group.skills.map((skill) => <li className="tag" key={skill}>{skill}</li>)}
                        </ul>
                    </article>
                ))}
            </div>
        </section>
    );
}
