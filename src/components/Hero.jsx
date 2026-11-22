import { portfolioData } from '../data/portfolio';

export default function Hero() {
    return (
        <section id="home" className="section-shell hero-section">
            <div className="hero-content">
                <p className="eyebrow">{portfolioData.title}</p>
                <h1>
                    <span className="hero-greeting">I build mobile products that scale.</span>
                    <span className="hero-name">{portfolioData.name}</span>
                </h1>
                <p className="hero-stack">{portfolioData.headline}</p>
                <p className="hero-bio">{portfolioData.bio}</p>

                <ul className="metric-list" aria-label="Career highlights">
                    <li><strong>4.5+</strong><span>Years experience</span></li>
                    <li><strong>10+</strong><span>Apps shipped to stores</span></li>
                    <li><strong>Clean Architecture</strong><span>& native interop</span></li>
                </ul>

                <nav aria-label="Primary actions" className="hero-actions">
                    <a href="#projects" className="button button-primary">View projects <span aria-hidden="true">↗</span></a>
                    <a href="#experience" className="button button-secondary">Experience</a>
                    <a href="#contact" className="button button-secondary">Contact</a>
                </nav>
            </div>
        </section>
    );
}
