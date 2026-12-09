import React, { useState, useEffect } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const SECTIONS = ['hero', 'work', 'about', 'projects', 'contact'];

const Navbar = () => {
    const { t, toggleLanguage, language } = useLanguage();
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState('hero');
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 24);
            let current = 'hero';
            for (const id of SECTIONS) {
                const el = document.getElementById(id);
                if (el && window.scrollY >= el.offsetTop - 120) current = id;
            }
            setActive(current);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const onResize = () => { if (window.innerWidth > 768) setMenuOpen(false); };
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    const links = SECTIONS.slice(1).map((id, i) => ({
        id,
        href: `#${id}`,
        num: String(i + 1).padStart(2, '0'),
        label: t.nav[id],
    }));

    const onDark = active === 'work' && !menuOpen;

    return (
        <>
            <nav className={`navbar${scrolled ? ' scrolled' : ''}${onDark ? ' on-dark' : ''}`}>
                <div className="navbar-inner">
                    <a href="#hero" className="nav-logo">
                        <span className="nav-logo-mark">MM</span>
                        <span className="nav-logo-text">Machovský</span>
                    </a>

                    <div className="desktop-nav">
                        {links.map(link => (
                            <a
                                key={link.id}
                                href={link.href}
                                className={`nav-link${active === link.id ? ' active' : ''}`}
                            >
                                <span className="nav-num">{link.num}</span>
                                {link.label}
                            </a>
                        ))}
                        <button className="nav-lang-btn" onClick={toggleLanguage} aria-label="Switch language">
                            <span className={language === 'cs' ? 'on' : ''}>CS</span>
                            <span className={language === 'en' ? 'on' : ''}>EN</span>
                        </button>
                    </div>

                    <button className="mobile-btn" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu">
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {menuOpen && (
                    <m.div
                        className="mobile-menu-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }}
                    >
                        {links.map((link, i) => (
                            <m.a
                                key={link.id}
                                href={link.href}
                                className="mobile-menu-link"
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.06 }}
                                onClick={() => setMenuOpen(false)}
                            >
                                <span className="nav-num">{link.num}</span>
                                {link.label}
                            </m.a>
                        ))}
                        <button
                            className="nav-lang-btn"
                            onClick={() => { toggleLanguage(); setMenuOpen(false); }}
                        >
                            <span className={language === 'cs' ? 'on' : ''}>CS</span>
                            <span className={language === 'en' ? 'on' : ''}>EN</span>
                        </button>
                    </m.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
