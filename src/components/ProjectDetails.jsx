import { useEffect, useRef } from 'react';

export default function ProjectDetails({ project, onClose }) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (dialog && !dialog.open) dialog.showModal();
    }, []);

    return (
        <dialog
            ref={dialogRef}
            className="project-dialog"
            aria-labelledby="project-dialog-title"
            onClose={onClose}
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => {
                if (event.target === dialogRef.current) dialogRef.current.close();
            }}
        >
            <div className="dialog-content">
                <button className="dialog-close" type="button" onClick={() => dialogRef.current.close()}>
                    <span className="sr-only">Close case study</span>
                    <span aria-hidden="true">×</span>
                </button>
                <p className="eyebrow">{project.category} case study</p>
                <h2 id="project-dialog-title">{project.title}</h2>
                <p className="section-copy">{project.description}</p>

                <h3>Impact</h3>
                <ul className="impact-list">
                    {project.impact.map((impact) => <li key={impact}>{impact}</li>)}
                </ul>

                <h3>Architecture & technology</h3>
                <div className="tag-list">
                    {[...project.architecture, ...project.technologies].map((tag) => (
                        <span className="tag" key={tag}>{tag}</span>
                    ))}
                </div>

                <div className="case-study-notes">
                    <div><h3>Security</h3><p className="section-copy">{project.security}</p></div>
                    <div><h3>Performance</h3><p className="section-copy">{project.performance}</p></div>
                </div>
            </div>
        </dialog>
    );
}
