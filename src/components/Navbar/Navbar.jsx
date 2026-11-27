
import { useEffect, useState } from "react";
import "./Navbar.css";

const navigationLinks = [
    { label: "Home", href: "#hero" },
    { label: "Story", href: "#story" },
    { label: "Design", href: "#design" },
    { label: "Technology", href: "#engineering" },
    { label: "Experience", href: "#features" }
];

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState("#hero");
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);

            const sections = navigationLinks
                .map((link) => document.querySelector(link.href))
                .filter(Boolean);

            let currentSection = "#hero";

            sections.forEach((section) => {
                if (window.scrollY >= section.offsetTop - 180) {
                    currentSection = `#${section.id}`;
                }
            });

            setActiveLink(currentSection);
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true
        });

        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        document.body.classList.toggle("no-scroll", menuOpen);

        return () => {
            document.body.classList.remove("no-scroll");
        };
    }, [menuOpen]);

    const handleNavigation = (href) => {
        setActiveLink(href);
        setMenuOpen(false);
    };

    return (
        <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
            <div className="navbar-container">

                <a
                    href="#hero"
                    className="navbar-logo"
                    onClick={() => handleNavigation("#hero")}
                    aria-label="AUREL home"
                >
                    <span className="logo-symbol">
                        <span></span>
                        <span></span>
                        <span></span>
                    </span>

                    <span className="logo-text">AUREL<span>.</span></span>
                </a>

                <nav className={`navbar-links ${menuOpen ? "navbar-links-open" : ""}`}>
                    <div className="mobile-menu-label">
                        <span>EXPLORE AUREL</span>
                        <span>01 — 05</span>
                    </div>

                    {navigationLinks.map((link, index) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className={`navbar-link ${activeLink === link.href ? "navbar-link-active" : ""}`}
                            onClick={() => handleNavigation(link.href)}
                        >
                            <span className="nav-link-number">
                                0{index + 1}
                            </span>
                            <span>{link.label}</span>
                        </a>
                    ))}

                    <a
                        href="#specifications"
                        className="mobile-nav-cta"
                        onClick={() => handleNavigation("#specifications")}
                    >
                        EXPLORE PRODUCT
                        <span>↗</span>
                    </a>
                </nav>

                <div className="navbar-actions">
                    <div className="navbar-status">
                        <span className="status-indicator"></span>
                        <span>BEYOND TIME</span>
                    </div>

                    <a
                        href="#specifications"
                        className="navbar-cta"
                        onClick={() => handleNavigation("#specifications")}
                    >
                        DISCOVER
                        <span>↗</span>
                    </a>

                    <button
                        className={`navbar-toggle ${menuOpen ? "navbar-toggle-open" : ""}`}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                        aria-expanded={menuOpen}
                        aria-controls="navbar-navigation"
                    >
                        <span></span>
                        <span></span>
                    </button>
                </div>

            </div>

            <div className="navbar-bottom-line"></div>
        </header>
    );
}

export default Navbar;
