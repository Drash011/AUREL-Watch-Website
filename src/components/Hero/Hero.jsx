import Watch3D from "../Watch3D/Watch3D";


import { useEffect, useRef } from "react";
import "./Hero.css";

export default  function Hero() {
    const heroRef = useRef(null);

    useEffect(() => {
        const gsap = window.gsap;

        if (!gsap || !heroRef.current) return;

        const context = gsap.context(() => {
            const timeline = gsap.timeline({
                defaults: {
                    ease: "power3.out"
                }
            });

            timeline
                .from(".hero-eyebrow", {
                    opacity: 0,
                    y: 20,
                    duration: 0.8
                })
                .from(".hero-title-line", {
                    opacity: 0,
                    y: 80,
                    duration: 1,
                    stagger: 0.15
                }, "-=0.45")
                .from(".hero-description", {
                    opacity: 0,
                    y: 25,
                    duration: 0.8
                }, "-=0.5")
                .from(".hero-actions", {
                    opacity: 0,
                    y: 20,
                    duration: 0.8
                }, "-=0.45")
                .from(".hero-product-visual", {
                    opacity: 0,
                    scale: 0.85,
                    duration: 1.5
                }, "-=1");
        }, heroRef);

        return () => context.revert();
    }, []);

    const scrollToSection = (section) => {
        const target = document.querySelector(section);

        if (!target) return;

        if (window.aurelLenis) {
            window.aurelLenis.scrollTo(target, {
                offset: -80,
                duration: 1.4
            });
        } else {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    };

    return (
        <section className="hero-section" id="hero" ref={heroRef}>

            <div className="hero-background">
                <div className="hero-grid"></div>
                <div className="hero-gradient hero-gradient-one"></div>
                <div className="hero-gradient hero-gradient-two"></div>
                <div className="hero-noise"></div>
            </div>

            <div className="hero-container">

                <div className="hero-content">

                    <div className="hero-eyebrow">
                        <span className="hero-eyebrow-line"></span>
                        <span>THE NEXT DIMENSION OF TIME</span>
                        <span className="hero-eyebrow-number">001 / 026</span>
                    </div>

                    <h1 className="hero-title">
                        <span className="hero-title-line">
                            BEYOND
                        </span>

                        <span className="hero-title-line hero-title-highlight">
                            TIME<span className="hero-title-dot">.</span>
                        </span>
                    </h1>

                    <p className="hero-description">
                        A new dimension of intelligent design.
                        Engineered for tomorrow. Designed to
                        redefine the way you experience time.
                    </p>

                    <div className="hero-actions">

                        <button
                            className="hero-primary-button"
                            onClick={() => scrollToSection("#design")}
                        >
                            <span>EXPLORE AUREL</span>
                            <span className="button-arrow">↗</span>
                        </button>

                        <button
                            className="hero-secondary-button"
                            onClick={() => scrollToSection("#engineering")}
                        >
                            <span className="play-icon">▷</span>
                            <span>DISCOVER TECHNOLOGY</span>
                        </button>

                    </div>

                    <div className="hero-bottom-info">
                        <div>
                            <span className="hero-info-label">COLLECTION</span>
                            <span className="hero-info-value">AUREL / 01</span>
                        </div>

                        <div>
                            <span className="hero-info-label">DESIGN PHILOSOPHY</span>
                            <span className="hero-info-value">FUTURE / FORM</span>
                        </div>
                    </div>

                </div>

                <div className="hero-product-visual">

                    <div className="hero-orbit hero-orbit-one"></div>
                    <div className="hero-orbit hero-orbit-two"></div>
                    <div className="hero-orbit hero-orbit-three"></div>

                    <div className="hero-product-glow"></div>

                    <div className="hero-product-top-label">
                        <span className="product-status-dot"></span>
                        <span>PRODUCT VISUALIZATION</span>
                    </div>

                    <div className="hero-watch-wrapper">
                        <div id="watch3d-container" className="hero-watch-canvas">
                            <Watch3D />
                        </div>
                    </div>

                    <div className="hero-product-label hero-product-label-one">
                        <span className="product-label-line"></span>
                        <div>
                            <span>01 / MATERIAL</span>
                            <strong>TITANIUM CORE</strong>
                        </div>
                    </div>

                    <div className="hero-product-label hero-product-label-two">
                        <span className="product-label-line"></span>
                        <div>
                            <span>02 / DISPLAY</span>
                            <strong>INFINITE CLARITY</strong>
                        </div>
                    </div>

                    <div className="hero-product-index">
                        <span>AR</span>
                        <strong>01</strong>
                    </div>

                    <div className="hero-visual-caption">
                        <span>FIG. 001 — AUREL SIGNATURE</span>
                        <span>DESIGNED FOR THE FUTURE</span>
                    </div>

                </div>

            </div>

            <div className="hero-scroll">
                <span>SCROLL TO EXPLORE</span>
                <div className="hero-scroll-track">
                    <div className="hero-scroll-progress"></div>
                </div>
            </div>

            <div className="hero-side-index">
                <span>01</span>
                <span className="hero-side-divider"></span>
                <span>06</span>
            </div>

        </section>
    );
}

