import React from 'react';
import { m } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SectionHeader from './SectionHeader';

const staticData = [
    { link: 'https://hostinec-web.vercel.app', tech: ['React', 'Vite'], year: '2024' },
    { link: 'https://www.kheadspatherapy.cz', tech: ['React', 'Framer'], year: '2024' },
    { link: 'https://mbeauty-eight.vercel.app/', tech: ['React', 'Vite'], year: '2025' },
    { link: 'https://barelcup.vercel.app/', tech: ['Next.js', 'Supabase'], year: '2026' },
];

const stack = [
    'React', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js', 'Supabase',
    'Three.js', 'Framer Motion', 'Tailwind', 'CSS', 'Vite', 'Git', 'Figma', 'REST APIs',
];

const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
});

const Projects = () => {
    const { t } = useLanguage();

    return (
        <section id="projects" className="section">
            <div className="container">
                <SectionHeader index="03" label={t.projects.label} />

                <div className="projects-head">
                    <m.h2 {...reveal(0)} className="display-lg">{t.projects.title}</m.h2>
                    <div>
                        <m.p {...reveal(0.1)} className="lead">{t.projects.lead}</m.p>
                        <m.ul {...reveal(0.15)} className="service-chips">
                            {t.projects.services.map(s => <li key={s}>{s}</li>)}
                        </m.ul>
                    </div>
                </div>

                <div className="project-list">
                    {t.projects.items.map((item, i) => {
                        const d = staticData[i];
                        return (
                            <m.a
                                key={item.title}
                                href={d.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="project-row"
                                {...reveal(i * 0.06)}
                            >
                                <span className="mono-num">{String(i + 1).padStart(2, '0')}</span>
                                <span className="project-main">
                                    <span className="project-title">{item.title}</span>
                                    <span className="project-desc">{item.desc}</span>
                                </span>
                                <span className="project-tags">
                                    {d.tech.map(tag => <span key={tag} className="tag">{tag}</span>)}
                                </span>
                                <span className="mono-num project-year">{d.year}</span>
                                <span className="project-arrow"><ArrowUpRight size={18} /></span>
                            </m.a>
                        );
                    })}
                </div>

                <m.div {...reveal(0)} className="stack">
                    <span className="stack-title">{t.projects.stackTitle}</span>
                    <ul>
                        {stack.map(s => <li key={s}>{s}</li>)}
                    </ul>
                </m.div>
            </div>
        </section>
    );
};

export default Projects;
