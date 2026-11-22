import { useState } from 'react';
import { portfolioData } from '../data/portfolio';
import ProjectDetails from './ProjectDetails';

const categories = ['All', ...new Set(portfolioData.projects.map((project) => project.category))];

export default function Projects() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedProject, setSelectedProject] = useState(null);
    const visibleProjects = activeCategory === 'All'
        ? portfolioData.projects
        : portfolioData.projects.filter((project) => project.category === activeCategory);

    return (
        <section id="projects" className="section-shell">
            <p className="eyebrow">Selected work</p>
            <h2 className="section-heading">Products with real-world impact</h2>
            <p className="section-copy section-intro">
                Cross-platform healthcare, enterprise, and commerce systems designed for real users and demanding workflows.
            </p>

            <div className="filter-list" role="group" aria-label="Filter projects by category">
                {categories.map((category) => (
                    <button
                        key={category}
                        type="button"
                        className={`filter-button${activeCategory === category ? ' is-active' : ''}`}
                        aria-pressed={activeCategory === category}
                        onClick={() => setActiveCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="project-grid">
                {visibleProjects.map((project) => (
                    <article className="project-card" key={project.title}>
                        <div className="project-card-topline">
                            <span className="project-mark" aria-hidden="true">{project.icon}</span>
                            <span className="project-category">{project.category}</span>
                        </div>
                        <h3>{project.title}</h3>
                        <p className="section-copy">{project.description}</p>
                        <ul className="impact-list" aria-label="Project impact">
                            {project.impact.map((impact) => <li key={impact}>{impact}</li>)}
                        </ul>
                        <div className="tag-list" aria-label="Architecture">
                            {project.architecture.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                        </div>
                        <button className="text-button" type="button" onClick={() => setSelectedProject(project)}>
                            Explore case study <span aria-hidden="true">→</span>
                        </button>
                    </article>
                ))}
            </div>

            {selectedProject && (
                <ProjectDetails project={selectedProject} onClose={() => setSelectedProject(null)} />
            )}
        </section>
    );
}
