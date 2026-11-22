import { useState } from 'react';
import { portfolioData } from '../data/portfolio';
import SocialLinks from './common/SocialLinks';

export default function Contact() {
    const [copyStatus, setCopyStatus] = useState('');

    const copyToClipboard = async (label, value) => {
        if (!navigator.clipboard?.writeText) {
            setCopyStatus('Clipboard access is unavailable in this browser. You can select and copy the contact detail.');
            return;
        }

        try {
            await navigator.clipboard.writeText(value);
            setCopyStatus(`${label} copied to clipboard.`);
        } catch {
            setCopyStatus(`Could not copy ${label.toLowerCase()}. Please select and copy it manually.`);
        }
    };

    return (
        <section id="contact" className="section-shell contact-section">
            <p className="eyebrow">Contact</p>
            <h2 className="section-heading">Let’s build something meaningful.</h2>
            <p className="section-copy section-intro">
                Open to conversations about mobile architecture, Flutter engineering, and building reliable products.
            </p>

            <div className="contact-grid">
                <div className="contact-item">
                    <span>Email</span>
                    <a href={`mailto:${portfolioData.email}`}>{portfolioData.email}</a>
                    <button className="text-button" type="button" onClick={() => copyToClipboard('Email', portfolioData.email)}>
                        Copy email
                    </button>
                </div>
                <div className="contact-item">
                    <span>Phone</span>
                    <a href={`tel:${portfolioData.phone.replace(/\s/g, '')}`}>{portfolioData.phone}</a>
                    <button className="text-button" type="button" onClick={() => copyToClipboard('Phone', portfolioData.phone)}>
                        Copy phone
                    </button>
                </div>
                <div className="contact-item">
                    <span>Website</span>
                    <a href={portfolioData.website}>{portfolioData.website.replace(/^https?:\/\//, '')}</a>
                </div>
            </div>
            <p className="copy-status" aria-live="polite">{copyStatus}</p>
            <SocialLinks links={portfolioData.socialLinks} compact />
        </section>
    );
}
