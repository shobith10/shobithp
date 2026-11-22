import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import { portfolioData } from './data/portfolio';

function App() {
    return (
        <div className="min-h-screen text-[#f3f4f6]">
            <Navbar />
            <a className="skip-link" href="#main-content">Skip to content</a>
            <main id="main-content" className="mx-auto max-w-6xl px-5 pt-32 sm:px-8">
                <Hero />
                <About />
                <Experience />
                <Projects />
                <Skills />
                <Achievements />
                <Contact />

                <footer className="site-footer">
                    <p>© {new Date().getFullYear()} Shobith P</p>
                    <a href={portfolioData.website}>portfolio.shobith.online</a>
                </footer>
            </main>
        </div>
    );
}

export default App;
