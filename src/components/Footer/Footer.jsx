import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Footer.css";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);

  const scrollToTop = () => {
    if (window.aurelLenis) {
      window.aurelLenis.scrollTo(0, {
        duration: 1.5,
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const footer = footerRef.current;

    if (!footer) return;

    const context = gsap.context(() => {
      gsap.from(".footer-main-content", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footer,
          start: "top 85%",
        },
      });

      gsap.from(".footer-bottom", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".footer-bottom",
          start: "top 95%",
        },
      });
    }, footer);

    return () => context.revert();
  }, []);

  return (
    <>
      <footer className="footer-section" ref={footerRef}>
        <div className="footer-container">
          <div className="foorter-main-content">
            <div className="footer-top">
              <div className="footer-brand">
                <a href="#hero" className="footer-logo" aria-label="AUREL home">
                  <span className="footer-logo-symbol">A</span>
                  <span className="footer-logo-name">AUREL</span>
                </a>

                <p className="footer-brand-description">
                  Time, reimagined. Technology, refined. A new perspective on
                  what comes next.
                </p>

                <span className="footer-brand-caption">
                  BEYOND TIME. BEYOND ORDINARY.
                </span>
              </div>

              <div className="footer-links-group">
                <div className="footer-link-column">
                  <span className="footer-column-title">EXPLORE</span>

                  <a href="#hero">Home</a>
                  <a href="#story">Our Philosophy</a>
                  <a href="#design">Design</a>
                  <a href="#engineering">Engineering</a>
                </div>

                <div className="footer-link-column">
                  <span className="footer-column-title">DISCOVER</span>

                  <a href="#features">Features</a>
                  <a href="#specifications">Specifications</a>
                  <a href="#design">The Collection</a>
                  <a href="#hero">Our Vision</a>
                </div>

                <div className="footer-link-column">
                  <span className="footer-column-title">CONNECT</span>

                  <a href="mailto:hello@aurel.example">Email Us</a>

                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Instagram ↗
                  </a>

                  <a
                    href="https://www.behance.net/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Behance ↗
                  </a>
                </div>
              </div>
            </div>

            <div className="footer-giant-word">
              AUREL<span>.</span>
            </div>

            <div className="footer-motto">
              <span>THE FUTURE IS ON YOUR WRIST.</span>

              <button
                className="footer-back-top"
                type="button"
                onClick={scrollToTop}
              >
                Back To Top
                <span>↑</span>
              </button>
            </div>
          </div>

          <div className="footer-bottom">
            <span className="footer-copyright">
              © {new Date().getFullYear()} AUREL. ALL RIGHTS RESERVED.
            </span>

            <span className="footer-bottom-center">DESIGNED BEYOND TIME</span>

            <span className="footer-version">CONCEPT EXPERIENCE / 001</span>
          </div>
        </div>
      </footer>
    </>
  );
}
