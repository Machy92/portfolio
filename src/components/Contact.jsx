import React from 'react';
import { m } from 'framer-motion';
import { Github, Linkedin, Mail, Instagram, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SectionHeader from './SectionHeader';

const EMAIL = 'machy.machy92@gmail.com';

const socials = [
    { Icon: Github, label: 'GitHub', href: 'https://github.com/Machy92' },
    { Icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/mat%C4%9Bj-machovsk%C3%BD-9731663a9/' },
    { Icon: Mail, label: 'Email', href: `mailto:${EMAIL}` },
    { Icon: Instagram, label: 'Instagram', href: 'https://instagram.com/Machyx42012' },
];

const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
});

const Contact = () => {
    const { t } = useLanguage();

    return (
        <section id="contact" className="section section-signal">
            <div className="container">
                <SectionHeader index="04" label={t.contact.label} />

                <div className="contact-grid">
                    <div>
                        <m.h2 {...reveal(0)} className="display-xl">{t.contact.title}</m.h2>
                        <m.p {...reveal(0.1)} className="lead">{t.contact.desc}</m.p>
                    </div>

                    <m.a {...reveal(0.15)} href={`mailto:${EMAIL}`} className="contact-email">
                        <span>{EMAIL}</span>
                        <ArrowUpRight size={28} />
                    </m.a>
                </div>

                <m.ul {...reveal(0.2)} className="socials">
                    {socials.map(({ Icon, label, href }) => (
                        <li key={label}>
                            <a href={href} target="_blank" rel="noopener noreferrer">
                                <Icon size={15} />
                                {label}
                            </a>
                        </li>
                    ))}
                </m.ul>

                <footer className="footer">
                    <span>© {new Date().getFullYear()} Matěj Machovský</span>
                    <span>Ústí nad Labem · Děčín</span>
                    <span>{t.contact.footer}</span>
                </footer>
            </div>
        </section>
    );
};

export default Contact;
