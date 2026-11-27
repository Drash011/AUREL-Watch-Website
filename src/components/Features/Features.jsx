
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Features.css";

gsap.registerPlugin(ScrollTrigger);

const features = [
    {
        number: "01",
        category: "HEALTH & WELLNESS",
        title: "Your wellbeing.",
        accent: "In focus.",
        description:
            "Keep your daily wellness experience closer with a clear and thoughtfully designed interface.",
        icon: "pulse",
        detail: "WELLNESS EXPERIENCE",
        size: "large"
    },
    {
        number: "02",
        category: "CONNECTED LIFE",
        title: "Stay in sync.",
        accent: "Stay ahead.",
        description:
            "A connected experience that keeps useful information within easy reach.",
        icon: "connection",
        detail: "SEAMLESS CONNECTIVITY",
        size: "small"
    },
    {
        number: "03",
        category: "PERSONAL EXPERIENCE",
        title: "Made for you.",
        accent: "Every day.",
        description:
            "A clean interface designed to make everyday interactions feel natural.",
        icon: "custom",
        detail: "PERSONALIZED INTERFACE",
        size: "small"
    },
    {
        number: "04",
        category: "EVERYDAY PERFORMANCE",
        title: "Power your day.",
        accent: "Your way.",
        description:
            "Keep your everyday essentials organized in one focused smartwatch experience.",
        icon: "energy",
        detail: "EVERYDAY CONVENIENCE",
        size: "large"
    }
];

function FeatureIcon({ type }) {
    if (type === "pulse") {
        return (
            <svg viewBox="0 0 120 120" fill="none">
                <circle cx="60" cy="60" r="43" />
                <circle cx="60" cy="60" r="32" />
                <path d="M20 61H40L50 42L65 79L76 54L84 61H100" />
                <circle cx="60" cy="60" r="4" />
            </svg>
        );
    }

    if (type === "connection") {
        return (
            <svg viewBox="0 0 120 120" fill="none">
                <circle cx="60" cy="60" r="8" />
                <circle cx="60" cy="60" r="25" />
                <circle cx="60" cy="60" r="43" />
                <path d="M60 17V35M60 85V103M17 60H35M85 60H103" />
                <path d="M60 52V60L68 66" />
            </svg>
        );
    }

    if (type === "custom") {
        return (
            <svg viewBox="0 0 120 120" fill="none">
                <rect x="25" y="25" width="70" height="70" rx="19" />
                <path d="M45 45H75M45 60H75M45 75H63" />
                <circle cx="82" cy="82" r="8" />
            </svg>
        );
    }

    return (
        <svg viewBox="0 0 120 120" fill="none">
            <path d="M66 12L34 65H56L48 108L87 49H63L66 12Z" />
            <circle cx="60" cy="60" r="48" />
        </svg>
    );
}

function Features() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const context = gsap.context(() => {
            gsap.from(".features-heading-line", {
                y: 85,
                opacity: 0,
                stagger: 0.15,
                duration: 1,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: ".features-heading",
                    start: "top 82%"
                }
            });

            gsap.from(".features-intro", {
                y: 30,
                opacity: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: ".features-intro",
                    start: "top 85%"
                }
            });

            gsap.from(".feature-card", {
                y: 65,
                opacity: 0,
                stagger: 0.14,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".features-grid",
                    start: "top 82%"
                }
            });

            gsap.from(".features-bottom", {
                y: 25,
                opacity: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: ".features-bottom",
                    start: "top 90%"
                }
            });
        }, section);

        return () => context.revert();
    }, []);

    return (
        <section
            className="features-section"
            id="features"
            ref={sectionRef}
        >
            <div className="features-container">

                <div className="features-topline">
                    <div className="features-eyebrow">
                        <span className="features-eyebrow-line"></span>
                        THE AUREL EXPERIENCE
                    </div>

                    <span className="features-index">
                        005 / FEATURES
                    </span>
                </div>

                <div className="features-heading">
                    <span className="features-heading-line">
                        MORE THAN
                    </span>

                    <span className="features-heading-line features-heading-accent">
                        A MOMENT.
                    </span>
                </div>

                <div className="features-intro">
                    <p>
                        Thoughtful technology.
                        Refined interactions.
                        Everything comes together to create
                        a more intuitive everyday experience.
                    </p>

                    <span className="features-intro-note">
                        EXPLORE THE EXPERIENCE
                    </span>
                </div>

                <div className="features-grid">
                    {features.map((feature) => (
                        <article
                            className={`feature-card feature-card-${feature.size}`}
                            key={feature.number}
                        >
                            <div className="feature-card-top">
                                <span className="feature-number">
                                    {feature.number}
                                </span>

                                <span className="feature-category">
                                    {feature.category}
                                </span>
                            </div>

                            <div className={`feature-icon feature-icon-${feature.icon}`}>
                                <div className="feature-icon-glow"></div>
                                <FeatureIcon type={feature.icon} />
                            </div>

                            <div className="feature-card-content">
                                <h3>
                                    {feature.title}
                                    <span>{feature.accent}</span>
                                </h3>

                                <p>{feature.description}</p>
                            </div>

                            <div className="feature-card-bottom">
                                <span>{feature.detail}</span>

                                <span className="feature-card-arrow">
                                    ↗
                                </span>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="features-bottom">
                    <span>INTUITIVE BY DESIGN</span>

                    <span className="features-bottom-center">
                        EVERY DETAIL HAS A PURPOSE
                    </span>

                    <span>AUREL / 005</span>
                </div>

            </div>
        </section>
    );
}

export default Features;
