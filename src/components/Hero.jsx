import React from 'react';
import { m } from 'framer-motion';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import profileImg from '../assets/profile.jpg';

const ease = [0.22, 1, 0.36, 1];
const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease, delay },
});

const Hero = () => {
    const { t } = useLanguage();
    const marquee = [...t.hero.marquee, ...t.hero.marquee];

    return (
        <section id="hero" className="hero">
            <div className="container">
                <m.div {...fadeUp(0.1)} className="hero-meta">
                    <span>{t.hero.meta}</span>
                    <span>Ústí n. L. / Děčín</span>
                    <span className="hero-status">
                        <span className="status-dot" />
                        {t.hero.status}
                    </span>
                </m.div>

                <h1 className="hero-name">
                    {t.hero.title.map((line, i) => (
                        <span key={line} className="hero-name-line">
                            <m.span
                                initial={{ y: '105%' }}
                                animate={{ y: 0 }}
                                transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.1 }}
                            >
                                {line}
                            </m.span>
                        </span>
                    ))}
                </h1>

                <div className="hero-grid">
                    <m.div {...fadeUp(0.45)} className="hero-intro">
                        <p>{t.hero.intro}</p>
                        <div className="hero-ctas">
                            <a href="#projects" className="btn-primary">
                                {t.hero.cta} <ArrowRight size={16} />
                            </a>
                            <a href="#contact" className="btn-outline">
                                {t.hero.secondary}
                            </a>
                        </div>
                    </m.div>

                    <m.ol {...fadeUp(0.55)} className="hero-roles">
                        {t.hero.roles.map((role, i) => (
                            <li key={role}>
                                <span className="mono-num">{String(i + 1).padStart(2, '0')}</span>
                                <span>{role}</span>
                                {i < 3 && <ArrowDownRight size={14} className="role-arrow" />}
                            </li>
                        ))}
                    </m.ol>

                    <m.figure {...fadeUp(0.65)} className="hero-photo">
                        <img src={profileImg} alt="Matěj Machovský" decoding="async" />
                        <figcaption>
                            <span>{t.hero.photoCaption}</span>
                            <span>2026</span>
                        </figcaption>
                    </m.figure>
                </div>
            </div>

            <div className="marquee" aria-hidden="true">
                <div className="marquee-track">
                    {marquee.map((item, i) => (
                        <span key={i} className="marquee-item">
                            {item}<span className="marquee-sep">✦</span>
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hero;
