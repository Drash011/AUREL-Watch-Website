
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Design.css";

gsap.registerPlugin(ScrollTrigger);

export default function Design() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const context = gsap.context(() => {
            gsap.from(".design-heading-line", {
                y: 90,
                opacity: 0,
                stagger: 0.15,
                duration: 1,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: ".design-heading",
                    start: "top 82%"
                }
            });

            gsap.from(".design-intro", {
                y: 35,
                opacity: 0,
                duration: 0.9,
                scrollTrigger: {
                    trigger: ".design-intro",
                    start: "top 85%"
                }
            });

            gsap.from(".design-product-card", {
                y: 70,
                opacity: 0,
                stagger: 0.18,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".design-products",
                    start: "top 82%"
                }
            });

            gsap.from(".design-detail", {
                x: 35,
                opacity: 0,
                stagger: 0.16,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".design-details",
                    start: "top 85%"
                }
            });

            gsap.from(".design-bottom-note", {
                opacity: 0,
                y: 25,
                duration: 0.8,
                scrollTrigger: {
                    trigger: ".design-bottom-note",
                    start: "top 90%"
                }
            });
        }, section);

        return () => context.revert();
    }, []);

    return (
        <section
            className="design-section"
            id="design"
            ref={sectionRef}
        >
            <div className="design-container">

                <div className="design-topline">
                    <div className="design-eyebrow">
                        <span className="design-eyebrow-line"></span>
                        FORM MEETS FUNCTION
                    </div>

                    <span className="design-index">
                        003 / DESIGN LANGUAGE
                    </span>
                </div>

                <div className="design-heading">
                    <span className="design-heading-line">
                        CRAFTED
                    </span>

                    <span className="design-heading-line design-heading-accent">
                        TO PERFECTION.
                    </span>
                </div>

                <div className="design-intro">
                    <p>
                        Every curve has a reason. Every material
                        has a purpose. AUREL brings precision
                        engineering and minimal aesthetics
                        into one distinctive form.
                    </p>

                    <span className="design-intro-tag">
                        DESIGNED WITH INTENTION / BUILT TO INSPIRE
                    </span>
                </div>

                <div className="design-products">

                    <article className="design-product-card design-card-main">
                        <div className="design-card-visual design-visual-metal">
                            <div className="design-visual-glow"></div>

                            <div className="design-orbit design-orbit-one"></div>
                            <div className="design-orbit design-orbit-two"></div>

                            <div className="design-metal-object">
                                <div className="design-metal-frame"></div>
                                <div className="design-metal-inner"></div>
                                <div className="design-metal-highlight"></div>
                                <div className="design-metal-dot"></div>
                            </div>

                            <span className="design-visual-number">01</span>
                            <span className="design-visual-caption">
                                PRECISION TITANIUM
                            </span>
                        </div>

                        <div className="design-card-content">
                            <div>
                                <span className="design-card-label">
                                    MATERIAL / 001
                                </span>

                                <h3>Titanium Core</h3>

                                <p>
                                    A refined metallic structure
                                    with a sculpted silhouette
                                    and precision-finished edges.
                                </p>
                            </div>

                            <span className="design-card-arrow">↗</span>
                        </div>
                    </article>

                    <article className="design-product-card">
                        <div className="design-card-visual design-visual-display">
                            <div className="design-display-glow"></div>

                            <div className="design-display-object">
                                <div className="design-display-circle">
                                    <span className="design-display-time">
                                        10:09
                                    </span>
                                    <span className="design-display-date">
                                        AUREL / LIVE
                                    </span>
                                </div>
                            </div>

                            <span className="design-visual-number">02</span>
                            <span className="design-visual-caption">
                                INFINITE CLARITY
                            </span>
                        </div>

                        <div className="design-card-content">
                            <div>
                                <span className="design-card-label">
                                    DISPLAY / 002
                                </span>

                                <h3>Infinite Clarity</h3>

                                <p>
                                    A deep, immersive digital
                                    interface designed to make
                                    every detail feel effortless.
                                </p>
                            </div>

                            <span className="design-card-arrow">↗</span>
                        </div>
                    </article>

                    <article className="design-product-card">
                        <div className="design-card-visual design-visual-strap">
                            <div className="design-strap-glow"></div>

                            <div className="design-strap-object">
                                <div className="design-strap-band"></div>

                                <div className="design-strap-detail">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>

                                <div className="design-strap-connector"></div>
                            </div>

                            <span className="design-visual-number">03</span>
                            <span className="design-visual-caption">
                                REFINED COMFORT
                            </span>
                        </div>

                        <div className="design-card-content">
                            <div>
                                <span className="design-card-label">
                                    FINISH / 003
                                </span>

                                <h3>Refined Comfort</h3>

                                <p>
                                    A clean, seamless profile
                                    balancing everyday comfort
                                    with a distinctive finish.
                                </p>
                            </div>

                            <span className="design-card-arrow">↗</span>
                        </div>
                    </article>

                </div>

                <div className="design-details">

                    <div className="design-detail">
                        <span className="design-detail-number">01</span>

                        <div>
                            <h4>SCULPTED FORM</h4>
                            <p>
                                Balanced proportions.
                                Distinctive geometry.
                            </p>
                        </div>
                    </div>

                    <div className="design-detail">
                        <span className="design-detail-number">02</span>

                        <div>
                            <h4>PREMIUM FINISH</h4>
                            <p>
                                Refined surfaces.
                                Precision details.
                            </p>
                        </div>
                    </div>

                    <div className="design-detail">
                        <span className="design-detail-number">03</span>

                        <div>
                            <h4>TIMELESS IDENTITY</h4>
                            <p>
                                Minimal expression.
                                Futuristic character.
                            </p>
                        </div>
                    </div>

                </div>

                <div className="design-bottom-note">
                    <span>ENGINEERED FOR TOMORROW</span>

                    <span className="design-bottom-symbol">
                        AUREL / 01
                    </span>

                    <span>FORM. FUNCTION. FUTURE.</span>
                </div>

            </div>
        </section>
    );
}