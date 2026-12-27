import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Eyebrow } from '../components/Shared.jsx';

const ongoingProjects = [
    {
        name: 'Forest Fence Breach Monitoring System',
        status: 'Ongoing Project',
        photo: '/ongoing-projects/forest-fence-breach.jpg',
        tags: ['Forest Protection', 'Smart Monitoring', 'Geospatial Technology'],
        description: 'A technology-driven initiative focused on strengthening forest boundary protection through intelligent fence monitoring and breach detection. The project aims to integrate sensing technologies with GIS-based spatial visualization to support the identification and monitoring of potential forest fence breaches.'
    },
    {
        name: 'Mobile GIS Application for Smart Agriculture',
        status: 'Ongoing Project',
        photo: '/ongoing-projects/smart-agriculture-gis.jpg',
        tags: ['Digital Agriculture', 'Mobile GIS', 'Agricultural Information Systems'],
        description: 'A mobile GIS application designed to facilitate location-based agricultural information access, field-level monitoring and improved communication between Farmers and Agricultural Officers under respective Krishi Bhavans. The initiative aims to promote the effective use of geospatial technologies in agricultural administration and management.'
    }
];

const pad = (n) => String(n).padStart(2, '0');

export function OngoingProjectsPage({ onBack }) {
    const [active, setActive] = useState(0);
    const cardRefs = useRef([]);

    useLayoutEffect(() => {
        window.scrollTo(0, 0);
        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;

        if (window.lenis) {
            window.lenis.scrollTo(0, { immediate: true, force: true });
            const timer = setTimeout(() => {
                window.lenis.scrollTo(0, { immediate: true, force: true });
                window.lenis.resize();
            }, 100);
            return () => clearTimeout(timer);
        }
    }, []);

    useEffect(() => {
        const obs = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const idx = Number(entry.target.dataset.index);
                        if (!Number.isNaN(idx)) setActive(idx);
                    }
                });
            },
            { rootMargin: '-35% 0px -35% 0px', threshold: 0.1 }
        );
        cardRefs.current.forEach((el) => el && obs.observe(el));
        return () => obs.disconnect();
    }, []);

    const goTo = (i) => {
        const el = cardRefs.current[i];
        if (!el) return;
        if (window.lenis) window.lenis.scrollTo(el, { offset: -90 });
        else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <section className="alliances-page ongoing-page" id="projects">
            {/* Atmosphere: glows and grid */}
            <div className="alliances-glow" aria-hidden="true" />
            <div className="alliances-grid" aria-hidden="true" />

            {/* Back Button - Fixed Top Left */}
            <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={onBack}
                className="alliances-back"
            >
                <span style={{ fontSize: '12px' }}>←</span> HOME
            </motion.button>

            {/* Progress rail */}
            <nav className="projects-rail" aria-label="Ongoing Projects">
                {ongoingProjects.map((project, i) => (
                    <button
                        key={project.name}
                        className={`projects-rail-dot${i === active ? ' is-active' : ''}`}
                        onClick={() => goTo(i)}
                        aria-label={project.name}
                        aria-current={i === active ? 'true' : undefined}
                    >
                        {pad(i + 1)}
                    </button>
                ))}
            </nav>

            <div className="wrap ongoing-wrap">
                {/* Page Header */}
                <header className="alliances-head ongoing-head">
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <Eyebrow style={{ justifyContent: 'center', fontSize: '13px' }}>Our Projects</Eyebrow>
                    </motion.div>
                    <motion.h1
                        className="display h1 ongoing-title"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.18 }}
                    >
                        Innovative Geospatial Solutions for{' '}
                        <span style={{ color: 'var(--accent)' }}>Real-World Challenges</span>
                    </motion.h1>
                    <motion.p
                        className="alliances-lede ongoing-lede"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.28 }}
                    >
                        Nexira Spatial is actively engaged in developing innovative geospatial solutions that address practical challenges in environmental protection, agriculture and natural resource management. Our ongoing projects combine GIS and emerging technologies to support smarter monitoring, improved information accessibility and informed decision-making.
                    </motion.p>
                </header>

                {/* Alternating side-by-side project cards (matching Alliances layout) */}
                <div className="alliances-list ongoing-list">
                    {ongoingProjects.map((project, i) => (
                        <motion.article
                            key={project.name}
                            ref={(el) => { cardRefs.current[i] = el; }}
                            data-index={i}
                            className={`alliance-card ongoing-card${i % 2 ? ' is-flipped' : ''}`}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                        >
                            {/* 16:9 visual showcase */}
                            <div className="ongoing-media">
                                <img
                                    src={project.photo}
                                    alt={project.name}
                                    loading={i === 0 ? 'eager' : 'lazy'}
                                />
                                <span className="alliance-index">{pad(i + 1)}</span>
                            </div>

                            {/* Project Info Body */}
                            <div className="alliance-body ongoing-body">
                                <div className="ongoing-top">
                                    <span className="ongoing-num">{pad(i + 1)}</span>
                                    <span className="ongoing-status">
                                        <i aria-hidden="true" />
                                        {project.status}
                                    </span>
                                </div>

                                <h2 className="ongoing-name">{project.name}</h2>

                                <div className="ongoing-tags" aria-label="Focus areas">
                                    {project.tags.map((tag, j) => (
                                        <span key={tag} className="ongoing-tag-item">
                                            {j > 0 && <span className="ongoing-tag-sep" aria-hidden="true">|</span>}
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <p className="ongoing-desc">{project.description}</p>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
