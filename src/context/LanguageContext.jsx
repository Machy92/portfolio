import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

const translations = {
    en: {
        nav: {
            work: "Now",
            about: "About",
            projects: "Web",
            contact: "Contact"
        },
        hero: {
            meta: "Portfolio — 2026",
            status: "Currently at Auto Anex Děčín",
            title: ["MATĚJ", "MACHOVSKÝ"],
            intro: "Technician between the workshop and the keyboard. By day I handle warranty repairs, service and software of Chinese cars. After hours I build websites.",
            cta: "What I do now",
            secondary: "Web projects",
            roles: ["Warranty Technician", "Mechanic", "Vehicle Programmer", "Web Developer"],
            photoCaption: "Auto Anex Děčín",
            marquee: ["Warranty", "Diagnostics", "Service", "ECU Programming", "Software Updates", "React", "Next.js", "Supabase", "Custom Websites"]
        },
        work: {
            label: "Now",
            company: "Auto Anex Děčín",
            title: "From code on the web to software in cars.",
            lead: "At Auto Anex Děčín I work in three roles at once. Warranty, workshop and electronics: my IT background finally meets something with wheels.",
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
            title: "Cars & code.",
            bio: "I'm a 20-year-old IT graduate from Ústí nad Labem. I've been writing code since 2020 and today I also work with cars every day. Both have one thing in common: they have to work, and when they don't, you have to find out why.",
            stats: [
                { num: "20", label: "Years old" },
                { num: "6+", label: "Years coding" },
                { num: "10+", label: "Web projects" }
            ],
            cards: [
                { title: "Who am I", desc: "A technician working where the workshop meets IT." },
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
            title: "I still build websites.",
            lead: "Alongside cars I take on custom websites and web apps: fast, responsive and built to fit the brand.",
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
            desc: "A car question, a website or just want to say hi? Write to me.",
            footer: "Built with React & Framer Motion."
        }
    },
    cs: {
        nav: {
            work: "Teď",
            about: "O mně",
            projects: "Weby",
            contact: "Kontakt"
        },
        hero: {
            meta: "Portfolio — 2026",
            status: "Aktuálně v Auto Anex Děčín",
            title: ["MATĚJ", "MACHOVSKÝ"],
            intro: "Technik mezi dílnou a klávesnicí. Přes den řeším garance, servis a software čínských vozů, po práci stavím weby.",
            cta: "Co dělám teď",
            secondary: "Webové projekty",
            roles: ["Garanční technik", "Mechanik", "Programátor vozů", "Web developer"],
            photoCaption: "Auto Anex Děčín",
            marquee: ["Garance", "Diagnostika", "Servis", "Programování ŘJ", "Aktualizace SW", "React", "Next.js", "Supabase", "Weby na míru"]
        },
        work: {
            label: "Teď",
            company: "Auto Anex Děčín",
            title: "Od kódu na webu po software v autech.",
            lead: "V Auto Anex Děčín působím ve třech rolích najednou. Garance, dílna i elektronika: moje IT zázemí se konečně potkalo s něčím, co má kola.",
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
            title: "Auta & kód.",
            bio: "Jsem 20letý absolvent IT z Ústí nad Labem. Kóduju od roku 2020 a dnes navíc každý den pracuju s auty. Obojí má jedno společné: musí to fungovat, a když to nefunguje, je potřeba zjistit proč.",
            stats: [
                { num: "20", label: "Let" },
                { num: "6+", label: "Let kóduju" },
                { num: "10+", label: "Webových projektů" }
            ],
            cards: [
                { title: "Kdo jsem", desc: "Technik na pomezí dílny a IT." },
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
            title: "Weby dělám dál.",
            lead: "Vedle aut beru i zakázky na weby a webové aplikace: rychlé, responzivní a sedící ke značce.",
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
            desc: "Dotaz k autu, nový web, nebo jen pozdrav? Napiš mi.",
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
