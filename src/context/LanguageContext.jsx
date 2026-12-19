import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

const translations = {
    en: {
        nav: {
            work: "Experience",
            about: "About",
            projects: "Web",
            contact: "Contact"
        },
        hero: {
            meta: "Portfolio — 2026",
            status: "Open for web projects",
            title: ["MATĚJ", "MACHOVSKÝ"],
            intro: "Web developer and technician from Ústí nad Labem. I design and build custom websites and web apps, and I also understand cars and the software inside them.",
            cta: "Web projects",
            secondary: "Get in touch",
            roles: ["Web Developer", "UI/UX Design", "Diagnostics & Service", "Vehicle Software"],
            photoCaption: "Ústí nad Labem",
            marquee: ["Custom Websites", "Web Apps", "React", "Next.js", "Supabase", "UI/UX", "Diagnostics", "ECU Programming"]
        },
        work: {
            label: "Experience",
            company: "Auto Anex Děčín",
            title: "Software in cars, too.",
            lead: "Besides the web I work at Auto Anex Děčín, where I handle warranty claims, servicing and vehicle software.",
            roles: [
                { title: "Warranty Technician", desc: "I process warranty claims from fault diagnosis through to communication with the manufacturer. Documentation, photo evidence and repair approvals." },
                { title: "Mechanic", desc: "Service inspections, diagnostics and repairs of passenger cars. Hands-on workshop work, from routine maintenance to electronics." },
                { title: "Chinese Car Programmer", desc: "Software updates for control units, coding and programming of Voyah, Dongfeng and Hongqi vehicles. This is where IT meets the car." }
            ],
            spec: [
                ["Company", "Auto Anex Děčín"],
                ["Location", "Děčín, CZ"],
                ["Since", "Oct 2026"],
                ["Focus", "Voyah · Dongfeng · Hongqi"]
            ]
        },
        about: {
            label: "About",
            title: "Code & cars.",
            bio: "I'm a 20-year-old IT graduate from Ústí nad Labem. I've been writing code since 2020 and today I also work with cars every day. Both have one thing in common: they have to work, and when they don't, you have to find out why.",
            stats: [
                { num: "20", label: "Years old" },
                { num: "6+", label: "Years coding" },
                { num: "10+", label: "Web projects" }
            ],
            cards: [
                { title: "Who am I", desc: "A web developer with a hands-on technical background." },
                { title: "Location", desc: "Ústí nad Labem, working in Děčín." },
                { title: "Education", desc: "IT graduate from SPŠUL, software development." },
                { title: "Web stack", desc: "React, Next.js, Supabase, Three.js." }
            ],
            journeyTitle: "Journey",
            timeline: [
                { year: "2020", title: "First code", desc: "Wrote my first HTML/CSS and fell in love with building things." },
                { year: "2022", title: "Freelancing", desc: "First paid commercial projects for local clients." },
                { year: "2023", title: "Web apps", desc: "React, Next.js and full-stack development with Supabase." },
                { year: "2026", title: "Auto Anex Děčín", desc: "Warranty technician, mechanic and programmer of Chinese cars." }
            ]
        },
        projects: {
            label: "Web",
            title: "Websites built to fit.",
            lead: "I design and build custom websites and web apps: fast, responsive and built to fit the brand.",
            services: ["Websites", "Web apps", "UI/UX design", "Optimization"],
            stackTitle: "Tech stack",
            items: [
                { title: "Hostinec pod kaštany", desc: "Website for a traditional Czech inn." },
                { title: "K-Head Spa Therapy", desc: "Calm, spa-focused web presentation." },
                { title: "Markéta Beauty", desc: "Beauty salon in Ústí nad Labem." },
                { title: "Barel Cup 2026", desc: "Street hockey tournament web app." }
            ]
        },
        contact: {
            label: "Contact",
            title: "Let's talk.",
            desc: "A new website, a collaboration or just want to say hi? Write to me.",
            footer: "Built with React & Framer Motion."
        }
    },
    cs: {
        nav: {
            work: "Praxe",
            about: "O mně",
            projects: "Weby",
            contact: "Kontakt"
        },
        hero: {
            meta: "Portfolio — 2026",
            status: "Beru zakázky na weby",
            title: ["MATĚJ", "MACHOVSKÝ"],
            intro: "Web developer a technik z Ústí nad Labem. Navrhuju a stavím weby a webové aplikace na míru a rozumím i autům a softwaru v nich.",
            cta: "Webové projekty",
            secondary: "Napiš mi",
            roles: ["Web developer", "UI/UX design", "Diagnostika & servis", "Software vozů"],
            photoCaption: "Ústí nad Labem",
            marquee: ["Weby na míru", "Webové aplikace", "React", "Next.js", "Supabase", "UI/UX", "Diagnostika", "Programování ŘJ"]
        },
        work: {
            label: "Praxe",
            company: "Auto Anex Děčín",
            title: "Software i v autech.",
            lead: "Kromě webů pracuju v Auto Anex Děčín, kde mám na starosti garance, servis a software vozů.",
            roles: [
                { title: "Garanční technik", desc: "Zpracovávám garanční reklamace od diagnostiky závady až po komunikaci s výrobcem. Dokumentace, fotodokumentace a schvalování oprav." },
                { title: "Mechanik", desc: "Servisní prohlídky, diagnostika a opravy osobních vozů. Práce v dílně od běžné údržby až po elektroniku." },
                { title: "Programátor čínských vozů", desc: "Aktualizace softwaru řídicích jednotek, kódování a programování vozů Voyah, Dongfeng a Hongqi. Tady se IT potkává s autem." }
            ],
            spec: [
                ["Firma", "Auto Anex Děčín"],
                ["Lokace", "Děčín, CZ"],
                ["Od", "Říjen 2026"],
                ["Zaměření", "Voyah · Dongfeng · Hongqi"]
            ]
        },
        about: {
            label: "O mně",
            title: "Kód & auta.",
            bio: "Jsem 20letý absolvent IT z Ústí nad Labem. Kóduju od roku 2020 a dnes navíc každý den pracuju s auty. Obojí má jedno společné: musí to fungovat, a když to nefunguje, je potřeba zjistit proč.",
            stats: [
                { num: "20", label: "Let" },
                { num: "6+", label: "Let kóduju" },
                { num: "10+", label: "Webových projektů" }
            ],
            cards: [
                { title: "Kdo jsem", desc: "Web developer s technickým zázemím." },
                { title: "Lokace", desc: "Ústí nad Labem, práce v Děčíně." },
                { title: "Vzdělání", desc: "Absolvent IT na SPŠUL, vývoj softwaru." },
                { title: "Web stack", desc: "React, Next.js, Supabase, Three.js." }
            ],
            journeyTitle: "Můj příběh",
            timeline: [
                { year: "2020", title: "První kód", desc: "Napsal jsem první řádky HTML/CSS a zamiloval se do tvoření." },
                { year: "2022", title: "Freelancing", desc: "První placené zakázky pro lokální klienty." },
                { year: "2023", title: "Webové aplikace", desc: "React, Next.js a full-stack vývoj se Supabase." },
                { year: "2026", title: "Auto Anex Děčín", desc: "Garanční technik, mechanik a programátor čínských vozů." }
            ]
        },
        projects: {
            label: "Weby",
            title: "Weby na míru.",
            lead: "Navrhuju a stavím weby a webové aplikace: rychlé, responzivní a sedící ke značce.",
            services: ["Weby na míru", "Webové aplikace", "UI/UX design", "Optimalizace"],
            stackTitle: "Technologie",
            items: [
                { title: "Hostinec pod kaštany", desc: "Web pro tradiční českou hospodu." },
                { title: "K-Head Spa Therapy", desc: "Klidná prezentace lázeňských služeb." },
                { title: "Markéta Beauty", desc: "Kosmetický salon v Ústí nad Labem." },
                { title: "Barel Cup 2026", desc: "Aplikace pro hokejbalový turnaj." }
            ]
        },
        contact: {
            label: "Kontakt",
            title: "Ozvi se.",
            desc: "Nový web, spolupráce, nebo jen pozdrav? Napiš mi.",
            footer: "Postaveno na React & Framer Motion."
        }
    }
};

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('cs');

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === 'en' ? 'cs' : 'en'));
    };

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, t: translations[language] }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
