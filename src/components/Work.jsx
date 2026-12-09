import React from 'react';
import { m } from 'framer-motion';
import { ShieldCheck, Wrench, Cpu } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SectionHeader from './SectionHeader';

const ICONS = [ShieldCheck, Wrench, Cpu];

const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
});

const Work = () => {
    const { t } = useLanguage();

    return (
        <section id="work" className="section section-dark">
            <div className="container">
                <SectionHeader index="01" label={`${t.work.label} — ${t.work.company}`} />

                <div className="work-head">
                    <m.h2 {...reveal(0)} className="display-lg">{t.work.title}</m.h2>
                    <m.p {...reveal(0.1)} className="lead">{t.work.lead}</m.p>
                </div>

                <div className="role-grid">
                    {t.work.roles.map((role, i) => {
                        const Icon = ICONS[i];
                        return (
                            <m.article key={role.title} {...reveal(i * 0.08)} className="role-card">
                                <div className="role-card-top">
                                    <span className="mono-num">R/{String(i + 1).padStart(2, '0')}</span>
                                    <Icon size={22} strokeWidth={1.6} className="role-icon" />
                                </div>
                                <h3>{role.title}</h3>
                                <p>{role.desc}</p>
                            </m.article>
                        );
                    })}
                </div>

                <m.dl {...reveal(0.1)} className="spec-table">
                    {t.work.spec.map(([k, v]) => (
                        <div key={k} className="spec-row">
                            <dt>{k}</dt>
                            <dd>{v}</dd>
                        </div>
                    ))}
                </m.dl>
            </div>
        </section>
    );
};

export default Work;
