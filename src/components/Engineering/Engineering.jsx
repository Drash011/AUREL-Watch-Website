
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Engineering.css";

gsap.registerPlugin(ScrollTrigger);

export default function Engineering() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const context = gsap.context(() => {
            gsap.from(".engineering-heading-line", {
                y: 90,
                opacity: 0,
                stagger: 0.15,
                duration: 1,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: ".engineering-heading",
                    start: "top 82%"
                }
            });

            gsap.from(".engineering-intro", {
                y: 35,
                opacity: 0,
                duration: 0.9,
                scrollTrigger: {
                    trigger: ".engineering-intro",
                    start: "top 85%"
                }
            });

            gsap.from(".engineering-core", {
                scale: 0.75,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".engineering-visual",
                    start: "top 80%"
                }
            });

            gsap.from(".engineering-orbit", {
                scale: 0.5,
                opacity: 0,
                stagger: 0.2,
                duration: 1.3,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".engineering-visual",
                    start: "top 80%"
                }
            });

            gsap.from(".engineering-spec", {
                x: 35,
                opacity: 0,
                stagger: 0.15,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".engineering-specs",
                    start: "top 85%"
                }
            });

            gsap.from(".engineering-bottom", {
                y: 25,
                opacity: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: ".engineering-bottom",
                    start: "top 90%"
                }
            });
        }, section);

        return () => context.revert();
    }, []);

    return (
        <section
            className="engineering-section"
            id="engineering"
            ref={sectionRef}
        >
            <div className="engineering-container">

                <div className="engineering-topline">
                    <div className="engineering-eyebrow">
                        <span className="engineering-eyebrow-line"></span>
                        BUILT BEYOND EXPECTATIONS
                    </div>

                    <span className="engineering-index">
                        004 / ENGINEERING
                    </span>
                </div>

                <div className="engineering-heading">
                    <span className="engineering-heading-line">
                        INTELLIGENCE
                    </span>

                    <span className="engineering-heading-line engineering-heading-accent">
                        IN EVERY DETAIL.
                    </span>
                </div>

                <div className="engineering-intro">
                    <p>
                        Technology should feel effortless.
                        Every element of AUREL is designed around
                        precision, responsiveness and a seamless
                        connection between you and your time.
                    </p>

                    <span className="engineering-intro-tag">
                        PRECISION / PERFORMANCE / PURPOSE
                    </span>
                </div>

                <div className="engineering-main">

                    <div className="engineering-visual">
                        <div className="engineering-visual-grid"></div>
                        <div className="engineering-visual-glow"></div>

                        <div className="engineering-orbit engineering-orbit-outer"></div>
                        <div className="engineering-orbit engineering-orbit-middle"></div>
                        <div className="engineering-orbit engineering-orbit-inner"></div>

                        <div className="engineering-core">
                            <div className="engineering-core-inner">
                                <span className="engineering-core-symbol">
                                    A
                                </span>

                                <span className="engineering-core-name">
                                    AUREL
                                </span>

                                <span className="engineering-core-status">
                                    SYSTEM ONLINE
                                </span>
                            </div>
                        </div>

                        <div className="engineering-node engineering-node-one">
                            <span className="engineering-node-dot"></span>
                            <span>PRECISION</span>
                        </div>

                        <div className="engineering-node engineering-node-two">
                            <span className="engineering-node-dot"></span>
                            <span>INTELLIGENCE</span>
                        </div>

                        <div className="engineering-node engineering-node-three">
                            <span className="engineering-node-dot"></span>
                            <span>EFFICIENCY</span>
                        </div>

                        <div className="engineering-visual-coordinate">
                            AUREL / CORE SYSTEM 001
                        </div>

                        <div className="engineering-visual-coordinate engineering-coordinate-bottom">
                            ENGINEERED FOR THE FUTURE
                        </div>
                    </div>

                    <div className="engineering-specs">

                        <div className="engineering-spec">
                            <div className="engineering-spec-top">
                                <span className="engineering-spec-number">
                                    01
                                </span>

                                <span className="engineering-spec-category">
                                    PROCESSING
                                </span>
                            </div>

                            <h3>Responsive Intelligence</h3>

                            <p>
                                A thoughtfully designed interface
                                that keeps essential interactions
                                simple and intuitive.
                            </p>

                            <div className="engineering-spec-line">
                                <span style={{ width: "92%" }}></span>
                            </div>

                            <span className="engineering-spec-caption">
                                DESIGNED FOR FLUID INTERACTION
                            </span>
                        </div>

                        <div className="engineering-spec">
                            <div className="engineering-spec-top">
                                <span className="engineering-spec-number">
                                    02
                                </span>

                                <span className="engineering-spec-category">
                                    CONNECTIVITY
                                </span>
                            </div>

                            <h3>Seamless Connection</h3>

                            <p>
                                A connected experience built around
                                convenient access and a consistent
                                digital interface.
                            </p>

                            <div className="engineering-spec-line">
                                <span style={{ width: "85%" }}></span>
                            </div>

                            <span className="engineering-spec-caption">
                                DESIGNED AROUND CONNECTION
                            </span>
                        </div>

                        <div className="engineering-spec">
                            <div className="engineering-spec-top">
                                <span className="engineering-spec-number">
                                    03
                                </span>

                                <span className="engineering-spec-category">
                                    EXPERIENCE
                                </span>
                            </div>

                            <h3>Effortless Control</h3>

                            <p>
                                An interface that brings useful
                                information closer, with a clean
                                and focused experience.
                            </p>

                            <div className="engineering-spec-line">
                                <span style={{ width: "96%" }}></span>
                            </div>

                            <span className="engineering-spec-caption">
                                MADE TO FEEL NATURAL
                            </span>
                        </div>

                    </div>
                </div>

                <div className="engineering-bottom">
                    <span>DESIGNED WITH PRECISION</span>

                    <span className="engineering-bottom-center">
                        TECHNOLOGY THAT FEELS NATURAL
                    </span>

                    <span>AUREL / 004</span>
                </div>

            </div>
        </section>
    );
}