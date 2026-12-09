import React, { useState, useEffect, forwardRef } from 'react';
import { m } from 'framer-motion';

const DURATION = 1100;

const Preloader = forwardRef(({ onComplete }, ref) => {
    const [value, setValue] = useState(0);

    useEffect(() => {
        let raf;
        let doneTimer;
        const start = performance.now();
        const tick = (now) => {
            const p = Math.min(1, (now - start) / DURATION);
            const eased = 1 - Math.pow(1 - p, 3);
            setValue(Math.round(eased * 100));
            if (p < 1) raf = requestAnimationFrame(tick);
            else doneTimer = setTimeout(onComplete, 250);
        };
        raf = requestAnimationFrame(tick);
        return () => { cancelAnimationFrame(raf); clearTimeout(doneTimer); };
    }, [onComplete]);

    return (
        <m.div
            ref={ref}
            className="preloader"
            exit={{ y: '-100%', transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
        >
            <div className="preloader-top">
                <span>Matěj Machovský</span>
                <span>Portfolio — 2026</span>
            </div>

            <div className="preloader-count">
                {String(value).padStart(3, '0')}
            </div>

            <div className="preloader-bar">
                <div className="preloader-bar-fill" style={{ transform: `scaleX(${value / 100})` }} />
            </div>
            <div className="preloader-bottom">
                <span>Garance · Servis · Software</span>
                <span>{value}%</span>
            </div>
        </m.div>
    );
});

export default Preloader;
