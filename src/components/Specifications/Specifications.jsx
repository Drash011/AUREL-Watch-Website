
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Specifications.css";

gsap.registerPlugin(ScrollTrigger);

const specifications = [
    {
        number: "01",
        category: "DESIGN",
        items: [
            ["Case Material", "Titanium-inspired finish"],
            ["Display", "Digital interface"],
            ["Design Language", "Futuristic minimal"],
            ["Strap", "Integrated flexible design"]
        ]
    },
    {
        number: "02",
        category: "EXPERIENCE",
        items: [
            ["Time Display", "Live digital clock"],
            ["Interface", "Customizable visual layout"],
            ["Interaction", "Responsive controls"],
            ["Personalization", "Individual display experience"]
        ]
    },
    {
        number: "03",
        category: "CONNECTIVITY",
        items: [
            ["Connection", "Smart device experience"],
            ["Notifications", "Quick information access"],
            ["Synchronization", "Connected interface"],
            ["Daily Use", "Everyday convenience"]
        ]
    }
];

export default function Specifications() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const context = gsap.context(() => {
            gsap.from(".specifications-heading-line", {
                y: 85,
                opacity: 0,
                stagger: 0.15,
                duration: 1,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: ".specifications-heading",
                    start: "top 82%"
                }
            });

            gsap.from(".specifications-intro", {
                y: 30,
                opacity: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: ".specifications-intro",
                    start: "top 85%"
                }
            });

            gsap.from(".specification-category", {
                y: 45,
                opacity: 0,
                stagger: 0.15,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".specifications-list",
                    start: "top 82%"
                }
            });

            gsap.from(".specifications-note", {
                y: 25,
                opacity: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: ".specifications-note",
                    start: "top 90%"
                }
            });
        }, section);

        return () => context.revert();
    }, []);

    return (
        <section
            className="specifications-section"
            id="specifications"
            ref={sectionRef}
        >
            <div className="specifications-container">

                <div className="specifications-topline">
                    <div className="specifications-eyebrow">
                        <span className="specifications-eyebrow-line"></span>
                        TECHNICAL OVERVIEW
                    </div>

                    <span className="specifications-index">
                        006 / SPECIFICATIONS
                    </span>
                </div>

                <div className="specifications-heading">
                    <span className="specifications-heading-line">
                        EVERY DETAIL.
                    </span>

                    <span className="specifications-heading-line specifications-heading-accent">
                        CONSIDERED.
                    </span>
                </div>

                <div className="specifications-intro">
                    <p>
                        A closer look at the design philosophy
                        and digital experience behind AUREL.
                        Every detail has a place. Every element
                        has a purpose.
                    </p>

                    <span className="specifications-intro-label">
                        PRODUCT OVERVIEW / AUREL 001
                    </span>
                </div>

                <div className="specifications-main">

                    <div className="specifications-visual">
                        <div className="specifications-visual-grid"></div>
                        <div className="specifications-visual-glow"></div>

                        <div className="specifications-visual-ring specifications-ring-one"></div>
                        <div className="specifications-visual-ring specifications-ring-two"></div>

                        <div className="specifications-product-mark">
                            <span>A</span>
                            <small>AUREL</small>
                        </div>

                        <div className="specifications-visual-label specifications-label-top">
                            <span className="specifications-label-dot"></span>
                            REFINED FORM
                        </div>

                        <div className="specifications-visual-label specifications-label-bottom">
                            ENGINEERED AROUND TIME
                        </div>

                        <span className="specifications-visual-index">
                            001 — 2026
                        </span>
                    </div>

                    <div className="specifications-list">
                        {specifications.map((group) => (
                            <div
                                className="specification-category"
                                key={group.number}
                            >
                                <div className="specification-category-heading">
                                    <span className="specification-number">
                                        {group.number}
                                    </span>

                                    <h3>{group.category}</h3>

                                    <span className="specification-count">
                                        {String(group.items.length).padStart(2, "0")} DETAILS
                                    </span>
                                </div>

                                <div className="specification-items">
                                    {group.items.map((item, index) => (
                                        <div
                                            className="specification-item"
                                            key={`${group.number}-${index}`}
                                        >
                                            <span className="specification-item-name">
                                                {item[0]}
                                            </span>

                                            <span className="specification-item-value">
                                                {item[1]}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                </div>

                <div className="specifications-note">
                    <span className="specifications-note-symbol">✳</span>

                    <p>
                        AUREL is presented as a concept smartwatch.
                        Product specifications shown here describe
                        the design direction and intended experience,
                        not verified hardware capabilities.
                    </p>

                    <span className="specifications-note-index">
                        AUREL / 006
                    </span>
                </div>

            </div>
        </section>
    );
}
