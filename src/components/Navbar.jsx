import { portfolioData } from '../data/portfolio';

export default function Navbar() {
    return (
        <nav aria-label="Main navigation" className="site-nav">
            <div className="site-nav-inner mx-auto max-w-6xl px-5 sm:px-8">
                <a href="#home" className="text-sm text-[#f3f4f6] transition-colors hover:text-[#4ade80]">
                    <span className="accent">[</span> {portfolioData.name} <span className="accent">]</span>
                </a>

                <div className="nav-links">
                    {portfolioData.sections.map((section) => (
                        <a
                            key={section}
                            href={`#${section.toLowerCase()}`}
                            className="soft-link"
                        >
                            {section}
                        </a>
                    ))}
                </div>

                <a
                    href="https://drive.google.com/file/d/1b4eZaC2sDuVO4eV29tC5PlfqxT-njUlM/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resume-link"
                >
                    Resume <span aria-hidden="true">↗</span>
                </a>
            </div>
        </nav>
    );
}
