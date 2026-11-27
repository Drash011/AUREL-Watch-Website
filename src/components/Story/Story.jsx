import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Story.css";
import { context } from "three/tsl";

gsap.registerPlugin(ScrollTrigger);

export default function Story() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const context = gsap.context(() => {
      gsap.from(".story-eyebrow", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        scrollTrigger: {
          trigger: section,
          start: "top 75",
        },
      });

      gsap.from(".story-title-line", {
        opacity: 0,
        y: 90,
        stagger: 0.15,
        duration: 1.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".story-title",
          start: "top 80%",
        },
      });

      gsap.from(".story-description", {
        opacity: 0,
        y: 35,
        duration: 0.9,
        scrollTrigger: {
          trigger: ".story-description",
          start: "top 85%",
        },
      });

      gsap.from(".story-stat", {
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".story-stats",
          start: "top 85%",
        },
      });

      gsap.from(".story-visual-ring", {
        scale: 0.5,
        opacity: 0,
        stagger: 0.2,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".story-visual",
          start: "top 80%",
        },
      });

      gsap.from(".story-visual-core", {
        scale: 0,
        opacity: 0,
        duration: 1.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".story-visual",
          start: "top 80%",
        },
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <>
      <section className="story-section" id="story" ref={sectionRef}>
        <div className="story-container">
          <div className="story-topline">
            <span className="story-eyebrow">
              <span className="story-eyebrow-line"></span>
              THE AUREL PHILOSOPHY
            </span>

            <span className="story-index">002 / THE BEGINNING</span>
          </div>

          <div className="story-main">
            <div className="story-content">
              <div className="story-title">
                <span className="story-title-line">TIME IS</span>

                <span className="story-title-line story-title-accent">
                  MORE.
                </span>
              </div>

              <p className="story-description">
                We beleive time should do more than pass. It should empower,
                inspire, and move with you. AUREL brings intelligent technology
                and thoughtful design together to create a different
                relationship with every second.
              </p>

              <div className="story-divider"></div>

              <div className="story-stats">
                <div className="story-stat">
                  <span className="story-stat-number">01</span>
                  <span className="story-stat-label">PURPOSEFUL DESIGN</span>
                </div>

                <div className="story-stat">
                  <span className="story-stat-number">02</span>
                  <span className="story-stat-label">
                    INTELLIGENT TECHNOLOGY
                  </span>
                </div>

                <div className="story-stat">
                  <span className="story-stat-number">03</span>
                  <span className="story-stat-label">TIMELESS EXPERIENCE</span>
                </div>
              </div>
            </div>

            <div className="story-visual">
              <div className="story-visual-grid"></div>
              <div className="story-visual-glow"></div>

              <div className="story-visual-ring story-ring-outer"></div>
              <div className="story-visual-ring story-ring-middle"></div>
              <div className="story-visual-ring story-ring-inner"></div>

              <div className="story-visual-core">
                <span className="story-core-symbol">A</span>
                <span className="story-core-caption">BEYOND THE ORDINARY</span>
              </div>

              <div className="story-visual-label story-label-top">
                <span>PRECISION</span>
                <span>01 / 03</span>
              </div>

              <div className="story-visual-label story-label-bottom">
                <span>ENGINEERING WITH INTENT</span>
                <span>EST. AUREL</span>
              </div>

              <div className="story-visual-cross story-cross-one"></div>
              <div className="story-visual-cross story-cross-two"></div>
            </div>
          </div>

          <div className="story-bottomline">
            <span>DESIGNED AROUND YOU</span>

            <span className="story-bottom-center">
              EVERY SECOND HAS A PURPOSE
            </span>

            <span>SCROLL TO DISCOVER</span>
          </div>
        </div>
      </section>
    </>
  );
}
