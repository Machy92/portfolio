import React from 'react';
import { m } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import SectionHeader from './SectionHeader';

const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
});

const About = () => {
    const { t } = useLanguage();

    return (
        <section id="about" className="section">
            <div className="container">
                <SectionHeader index="02" label={t.about.label} />

                <div className="about-grid">
                    <div>
                        <m.h2 {...reveal(0)} className="display-lg">{t.about.title}</m.h2>
                        <m.p {...reveal(0.1)} className="lead">{t.about.bio}</m.p>

                        <div className="stats">
                            {t.about.stats.map((s, i) => (
                                <m.div key={s.label} {...reveal(0.1 + i * 0.07)} className="stat">
                                    <div className="stat-num">{s.num}</div>
                                    <div className="stat-label">{s.label}</div>
                                </m.div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <div className="info-grid">
                            {t.about.cards.map((card, i) => (
                                <m.div key={card.title} {...reveal(i * 0.06)} className="info-cell">
                                    <div className="info-title">{card.title}</div>
                                    <div className="info-desc">{card.desc}</div>
                                </m.div>
                            ))}
                        </div>

                        <m.h3 {...reveal(0)} className="timeline-title">{t.about.journeyTitle}</m.h3>
                        <ol className="timeline">
                            {t.about.timeline.map((item, i) => {
                                const isLast = i === t.about.timeline.length - 1;
                                return (
                                    <m.li
                                        key={item.year}
                                        {...reveal(i * 0.07)}
                                        className={`timeline-item${isLast ? ' current' : ''}`}
                                    >
                                        <span className="timeline-year">{item.year}</span>
                                        <div>
                                            <div className="timeline-name">{item.title}</div>
                                            <p className="timeline-desc">{item.desc}</p>
                                        </div>
                                    </m.li>
                                );
                            })}
                        </ol>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
