"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import {
    EMAIL,
    SOCIAL,
    METRICS,
    EXPERIENCES,
    EDUCATION,
    PROJECTS,
    SKILL_GROUPS,
} from "@/constants/portfolio";

const SHOW_METRICS = true;

/* Work carousel: native scroll-snap track, arrows + dots drive one page per
   click. Page size follows the CSS breakpoints (3-up / 2-up / 1-up), so it is
   measured from the DOM rather than hard-coded. */
function WorkCarousel() {
    const trackRef = useRef<HTMLDivElement>(null);
    const [pages, setPages] = useState(1);
    const [active, setActive] = useState(0);

    /* Snap points sit on card boundaries, not on multiples of the track width,
       so page maths has to come from card geometry, otherwise the final page
       (whose scrollLeft is clamped to the max) never registers as active. */
    const metrics = useCallback(() => {
        const el = trackRef.current;
        if (!el || !el.clientWidth) return null;
        const first = el.firstElementChild as HTMLElement | null;
        if (!first) return null;
        const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
        const step = first.getBoundingClientRect().width + gap;
        if (step <= 0) return null;
        const perView = Math.max(1, Math.round((el.clientWidth + gap) / step));
        const count = el.childElementCount;
        return {
            el,
            pageStep: perView * step,
            pages: Math.max(1, Math.ceil(count / perView)),
            maxScroll: el.scrollWidth - el.clientWidth,
        };
    }, []);

    const measure = useCallback(() => {
        const m = metrics();
        if (!m) return;
        setPages(m.pages);
        setActive(
            m.el.scrollLeft >= m.maxScroll - 2
                ? m.pages - 1
                : Math.min(m.pages - 1, Math.round(m.el.scrollLeft / m.pageStep))
        );
    }, [metrics]);

    useEffect(() => {
        const el = trackRef.current;
        if (!el) return;
        measure();
        let frame = 0;
        const onScroll = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(measure);
        };
        el.addEventListener("scroll", onScroll, { passive: true });
        /* Observe a card as well as the track: at a breakpoint the cards resize
           while the track's own width may not, and missing that would leave a
           stale page count with cards unreachable from the arrows. */
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        if (el.firstElementChild) ro.observe(el.firstElementChild);
        return () => {
            cancelAnimationFrame(frame);
            el.removeEventListener("scroll", onScroll);
            ro.disconnect();
        };
    }, [measure]);

    /* Set active up front rather than waiting for the scroll listener: the
       listener is rAF-throttled, so a fast second click would otherwise compute
       its target from a stale page index. */
    const goTo = (page: number) => {
        const m = metrics();
        if (!m) return;
        const target = Math.max(0, Math.min(page, m.pages - 1));
        setActive(target);
        m.el.scrollTo({ left: Math.min(target * m.pageStep, m.maxScroll) });
    };

    return (
        <div className="work-carousel" data-reveal>
            <div
                ref={trackRef}
                className="work-track"
                role="region"
                aria-roledescription="carousel"
                aria-label="Selected work"
                tabIndex={0}
            >
                {PROJECTS.map((p) => (
                    <article
                        key={p.name}
                        className="proj-card"
                        style={{
                            background: "var(--surface)",
                            border: "1px solid var(--line)",
                            borderRadius: 18,
                            overflow: "hidden",
                            display: "flex",
                            flexDirection: "column",
                        }}
                    >
                        <div
                            style={{
                                position: "relative",
                                aspectRatio: "16 / 10",
                                overflow: "hidden",
                                background: "var(--surface-2)",
                                borderBottom: "1px solid var(--line)",
                            }}
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={p.img}
                                alt={p.name}
                                loading="lazy"
                                className="proj-img"
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    display: "block",
                                }}
                            />
                            {p.featured && (
                                <span
                                    style={{
                                        position: "absolute",
                                        top: 14,
                                        left: 14,
                                        fontWeight: 500,
                                        fontSize: 10.5,
                                        letterSpacing: ".08em",
                                        textTransform: "uppercase",
                                        background:
                                            "color-mix(in srgb,var(--bg) 82%,transparent)",
                                        backdropFilter: "blur(6px)",
                                        WebkitBackdropFilter: "blur(6px)",
                                        border: "1px solid var(--line)",
                                        color: "var(--fg)",
                                        padding: "6px 11px",
                                        borderRadius: 999,
                                    }}
                                >
                                    ★ Featured
                                </span>
                            )}
                        </div>
                        <div
                            style={{
                                padding: "22px 22px 24px",
                                display: "flex",
                                flexDirection: "column",
                                gap: 12,
                                flex: 1,
                            }}
                        >
                            <div
                                style={{ display: "flex", flexDirection: "column", gap: 6 }}
                            >
                                <h3
                                    style={{
                                        margin: 0,
                                        fontWeight: 600,
                                        fontSize: 20,
                                        letterSpacing: "-.01em",
                                        ...display,
                                    }}
                                >
                                    {p.name}
                                </h3>
                                <p
                                    style={{
                                        margin: 0,
                                        fontSize: 14.5,
                                        lineHeight: 1.55,
                                        color: "var(--muted)",
                                    }}
                                >
                                    {p.desc}
                                </p>
                            </div>
                            <div
                                style={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: 7,
                                    marginTop: 2,
                                }}
                            >
                                {p.tags.map((t) => (
                                    <span
                                        key={t}
                                        style={{
                                            fontSize: 11.5,
                                            color: "var(--muted)",
                                            background: "var(--surface-2)",
                                            border: "1px solid var(--line)",
                                            borderRadius: 7,
                                            padding: "5px 9px",
                                        }}
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                            {p.code && (
                                <a
                                    href={p.code}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="link-accent"
                                    style={{
                                        marginTop: "auto",
                                        textDecoration: "none",
                                        fontSize: 13,
                                        fontWeight: 500,
                                        color: "var(--fg)",
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 8,
                                        paddingTop: 6,
                                    }}
                                >
                                    <span
                                        style={{
                                            width: 7,
                                            height: 7,
                                            borderRadius: "50%",
                                            background: "var(--accent)",
                                        }}
                                    />
                                    View code →
                                </a>
                            )}
                        </div>
                    </article>
                ))}
            </div>
            {pages > 1 && (
                <div className="work-controls">
                    <button
                        type="button"
                        className="work-arrow"
                        aria-label="Previous projects"
                        disabled={active <= 0}
                        onClick={() => goTo(active - 1)}
                    >
                        ←
                    </button>
                    <div className="work-dots">
                        {Array.from({ length: pages }, (_, i) => (
                            <button
                                key={i}
                                type="button"
                                className="work-dot"
                                aria-label={`Go to project page ${i + 1} of ${pages}`}
                                aria-current={i === active}
                                onClick={() => goTo(i)}
                            />
                        ))}
                    </div>
                    <button
                        type="button"
                        className="work-arrow"
                        aria-label="Next projects"
                        disabled={active >= pages - 1}
                        onClick={() => goTo(active + 1)}
                    >
                        →
                    </button>
                </div>
            )}
        </div>
    );
}


const display: CSSProperties = { fontFamily: "'Clash Display', sans-serif" };

function Eyebrow({ children }: { children: React.ReactNode }) {
    return (
        <p
            style={{
                margin: 0,
                fontWeight: 500,
                fontSize: 12,
                letterSpacing: ".14em",
                color: "var(--faint)",
                textTransform: "uppercase",
            }}
        >
            {children}
        </p>
    );
}

export default function Home() {
    // Scroll-reveal: mirror the prototype's IntersectionObserver + stagger.
    useEffect(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
        if (reduce) {
            els.forEach((el) => {
                el.style.opacity = "1";
                el.style.transform = "none";
            });
            return;
        }
        els.forEach((el, i) => {
            el.style.opacity = "0";
            el.style.transform = "translateY(28px)";
            el.style.transition =
                "opacity .8s cubic-bezier(.22,1,.36,1), transform .8s cubic-bezier(.22,1,.36,1)";
            el.style.transitionDelay = (i % 3) * 70 + "ms";
        });
        const io = new IntersectionObserver(
            (ents) => {
                ents.forEach((e) => {
                    if (e.isIntersecting) {
                        const t = e.target as HTMLElement;
                        t.style.opacity = "1";
                        t.style.transform = "none";
                        io.unobserve(t);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
        );
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    const toggleTheme = () => {
        const cur =
            document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        document.documentElement.dataset.theme = cur;
        try {
            localStorage.setItem("daffa-theme", cur);
        } catch {}
    };

    return (
        <div style={{ position: "relative", overflow: "hidden" }}>
            {/* Background grid texture */}
            <div
                aria-hidden="true"
                style={{
                    position: "fixed",
                    inset: 0,
                    zIndex: 0,
                    pointerEvents: "none",
                    backgroundImage:
                        "linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px)",
                    backgroundSize: "66px 66px",
                    maskImage:
                        "radial-gradient(ellipse 120% 88% at 50% 0%,#000 18%,transparent 74%)",
                    WebkitMaskImage:
                        "radial-gradient(ellipse 120% 88% at 50% 0%,#000 18%,transparent 74%)",
                }}
            />

            {/* Header / Nav */}
            <header
                style={{
                    position: "sticky",
                    top: 0,
                    zIndex: 50,
                    backdropFilter: "blur(14px)",
                    WebkitBackdropFilter: "blur(14px)",
                    background: "color-mix(in srgb,var(--bg) 80%,transparent)",
                    borderBottom: "1px solid var(--line)",
                }}
            >
                <nav className="site-nav">
                    <a
                        href="#top"
                        style={{
                            textDecoration: "none",
                            display: "flex",
                            alignItems: "center",
                            gap: 11,
                            fontWeight: 600,
                            letterSpacing: "-.01em",
                            fontSize: 15.5,
                        }}
                    >
                        <span
                            style={{
                                width: 30,
                                height: 30,
                                borderRadius: 8,
                                background: "var(--fg)",
                                color: "var(--bg)",
                                display: "grid",
                                placeItems: "center",
                                fontSize: 15,
                                fontWeight: 600,
                                ...display,
                            }}
                        >
                            D
                        </span>
                        Daffa Alfandy
                    </a>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <div className="nav-links">
                            {[
                                ["About", "#about"],
                                ["Experience", "#experience"],
                                ["Work", "#work"],
                                ["Skills", "#skills"],
                                ["Contact", "#contact"],
                            ].map(([label, href]) => (
                                <a
                                    key={href}
                                    href={href}
                                    className="nav-link"
                                    style={{
                                        textDecoration: "none",
                                        padding: "8px 13px",
                                        borderRadius: 9,
                                    }}
                                >
                                    {label}
                                </a>
                            ))}
                        </div>
                        <button
                            onClick={toggleTheme}
                            aria-label="Toggle theme"
                            className="theme-btn"
                            style={{
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                gap: 8,
                                background: "var(--surface)",
                                border: "1px solid var(--line)",
                                borderRadius: 999,
                                padding: "8px 13px",
                                color: "var(--fg)",
                                fontFamily: "'Satoshi', sans-serif",
                                fontWeight: 500,
                                fontSize: 11,
                                letterSpacing: ".12em",
                                textTransform: "uppercase",
                            }}
                        >
                            <span
                                style={{
                                    width: 11,
                                    height: 11,
                                    borderRadius: "50%",
                                    border: "1.5px solid var(--fg)",
                                    background: "var(--dot)",
                                    transition: "background .3s",
                                }}
                            />
                            Theme
                        </button>
                    </div>
                </nav>
            </header>

            <main
                id="top"
                className="site-main"
                style={{ position: "relative", zIndex: 1 }}
            >
                {/* Hero */}
                <section
                    style={{
                        padding: "clamp(66px,12vh,132px) 0 clamp(56px,9vh,104px)",
                        position: "relative",
                    }}
                >
                    <div
                        aria-hidden="true"
                        style={{
                            position: "absolute",
                            top: "-10%",
                            right: "-8%",
                            width: 540,
                            height: 540,
                            borderRadius: "50%",
                            background:
                                "radial-gradient(circle,var(--accent-soft),transparent 68%)",
                            filter: "blur(24px)",
                            animation: "glowMove 17s ease-in-out infinite",
                            pointerEvents: "none",
                        }}
                    />
                    <p
                        style={{
                            margin: "0 0 26px",
                            fontWeight: 500,
                            fontSize: 12.5,
                            letterSpacing: ".14em",
                            textTransform: "uppercase",
                            color: "var(--accent)",
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            animation: "floatUp .7s .05s both",
                        }}
                    >
                        <span
                            style={{
                                width: 26,
                                height: 1,
                                background: "var(--accent)",
                                display: "inline-block",
                            }}
                        />
                        Yogyakarta, Indonesia
                    </p>
                    <h1
                        style={{
                            margin: 0,
                            fontWeight: 600,
                            fontSize: "clamp(33px,8.4vw,90px)",
                            lineHeight: 0.98,
                            letterSpacing: "-.025em",
                            ...display,
                        }}
                    >
                        <span style={{ display: "block", animation: "floatUp .8s .12s both" }}>
                            Software engineer
                        </span>
                        <span
                            style={{
                                display: "block",
                                color: "var(--muted)",
                                animation: "floatUp .8s .22s both",
                            }}
                        >
                            building systems
                            <span style={{ color: "var(--accent)" }}> that scale.</span>
                        </span>
                    </h1>
                    <p
                        style={{
                            maxWidth: 626,
                            margin: "34px 0 0",
                            fontSize: "clamp(16px,1.9vw,19px)",
                            lineHeight: 1.62,
                            color: "var(--muted)",
                            animation: "floatUp .8s .34s both",
                        }}
                    >
                        I&apos;m{" "}
                        <span style={{ color: "var(--fg)", fontWeight: 500 }}>
                            Muhammad Daffa Alfandy
                        </span>{" "}
                        , a full-stack engineer with 5+ years building scalable backends and
                        full-stack apps in Go, PHP, Python &amp; TypeScript. I care about clean
                        architecture, measurable performance, and shipping fast with AI in the
                        loop.
                    </p>
                    <div
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: 13,
                            marginTop: 38,
                            animation: "floatUp .8s .46s both",
                        }}
                    >
                        <a
                            href="#work"
                            className="btn-primary"
                            style={{
                                textDecoration: "none",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 9,
                                background: "var(--accent)",
                                color: "var(--on-accent)",
                                padding: "14px 22px",
                                borderRadius: 12,
                                fontWeight: 600,
                                fontSize: 15,
                                boxShadow: "var(--shadow)",
                            }}
                        >
                            View selected work <span>→</span>
                        </a>
                        <a
                            href="#contact"
                            className="btn-outline"
                            style={{
                                textDecoration: "none",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 9,
                                background: "transparent",
                                color: "var(--fg)",
                                padding: "14px 22px",
                                borderRadius: 12,
                                fontWeight: 500,
                                fontSize: 15,
                                border: "1px solid var(--line-strong)",
                            }}
                        >
                            Request resume{" "}
                            <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 500 }}>
                                ↗
                            </span>
                        </a>
                    </div>
                    <div
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: 22,
                            marginTop: 36,
                            fontSize: 13.5,
                            animation: "floatUp .8s .56s both",
                        }}
                    >
                        {[
                            ["GitHub", SOCIAL.github, true],
                            ["LinkedIn", SOCIAL.linkedin, true],
                            [EMAIL, SOCIAL.email, false],
                        ].map(([label, href, external]) => (
                            <a
                                key={label as string}
                                href={href as string}
                                {...(external
                                    ? { target: "_blank", rel: "noopener noreferrer" }
                                    : {})}
                                className="social"
                                style={{
                                    textDecoration: "none",
                                    color: "var(--muted)",
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 8,
                                }}
                            >
                                <span
                                    style={{
                                        width: 6,
                                        height: 6,
                                        borderRadius: "50%",
                                        background: "currentColor",
                                    }}
                                />
                                {label}
                            </a>
                        ))}
                    </div>
                </section>

                {/* Stats strip */}
                {SHOW_METRICS && (
                    <section data-reveal style={{ marginBottom: "clamp(66px,11vh,124px)" }}>
                        <div
                            className="stats-strip"
                            style={{
                                gap: 1,
                                background: "var(--line)",
                                border: "1px solid var(--line)",
                                borderRadius: 14,
                                overflow: "hidden",
                            }}
                        >
                            {METRICS.map((m) => (
                                <div
                                    key={m.label}
                                    className="stat-cell"
                                    style={{
                                        background: "var(--surface)",
                                        padding: "20px 30px",
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: 5,
                                    }}
                                >
                                    <span
                                        style={{
                                            fontWeight: 600,
                                            fontSize: "clamp(24px,2.6vw,32px)",
                                            letterSpacing: "-.02em",
                                            lineHeight: 1,
                                            ...display,
                                        }}
                                    >
                                        {m.value}
                                    </span>
                                    <span
                                        style={{ fontSize: 12.5, color: "var(--muted)", lineHeight: 1.4 }}
                                    >
                                        {m.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* About */}
                <section
                    id="about"
                    style={{
                        scrollMarginTop: 88,
                        paddingBottom: "clamp(66px,11vh,124px)",
                    }}
                >
                    <div data-reveal className="about-grid">
                        <div className="about-sticky">
                            <Eyebrow>01 / About</Eyebrow>
                            <h2
                                style={{
                                    margin: "16px 0 0",
                                    fontWeight: 600,
                                    fontSize: "clamp(28px,3.6vw,42px)",
                                    letterSpacing: "-.02em",
                                    lineHeight: 1.05,
                                    ...display,
                                }}
                            >
                                A backend-leaning generalist.
                            </h2>
                        </div>
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 22,
                                fontSize: "clamp(16px,1.7vw,18.5px)",
                                lineHeight: 1.68,
                                color: "var(--muted)",
                            }}
                        >
                            <p style={{ margin: 0 }}>
                                My focus is the parts users never see but always feel: REST APIs,
                                data models, and the architecture that keeps a product fast as it
                                grows. At <span style={{ color: "var(--fg)" }}>Mekari</span> I cut
                                the Run Payroll process time by up to{" "}
                                <span style={{ color: "var(--fg)" }}>50%</span> and helped move a
                                core domain from PHP to Go.
                            </p>
                            <p style={{ margin: 0 }}>
                                I like owning things end-to-end: research, RFCs, rollout strategy,
                                and the release process itself. I&apos;ve led a Gitflow overhaul
                                across three repos, driven cross-team initiatives, and mentored
                                junior engineers along the way.
                            </p>
                            <p style={{ margin: 0 }}>
                                Lately I build with AI in the loop, using LLM API integration and
                                AI-assisted development, to ship features faster without cutting
                                corners on tests or clean architecture.
                            </p>
                            <div
                                style={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: 10,
                                    marginTop: 6,
                                }}
                            >
                                {[
                                    "Clean Architecture",
                                    "Test-Driven Dev",
                                    "CI/CD",
                                    "Domain-Driven Design",
                                ].map((chip) => (
                                    <span
                                        key={chip}
                                        style={{
                                            fontSize: 13,
                                            color: "var(--fg)",
                                            border: "1px solid var(--line)",
                                            borderRadius: 999,
                                            padding: "8px 15px",
                                            background: "var(--surface)",
                                        }}
                                    >
                                        {chip}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Experience */}
                <section
                    id="experience"
                    style={{
                        scrollMarginTop: 88,
                        paddingBottom: "clamp(66px,11vh,124px)",
                    }}
                >
                    <div
                        data-reveal
                        style={{
                            display: "flex",
                            alignItems: "baseline",
                            justifyContent: "space-between",
                            gap: 20,
                            flexWrap: "wrap",
                            marginBottom: "clamp(34px,5vw,56px)",
                        }}
                    >
                        <div>
                            <Eyebrow>02 / Experience</Eyebrow>
                            <h2
                                style={{
                                    margin: "16px 0 0",
                                    fontWeight: 600,
                                    fontSize: "clamp(28px,3.6vw,42px)",
                                    letterSpacing: "-.02em",
                                    ...display,
                                }}
                            >
                                Where I&apos;ve worked
                            </h2>
                        </div>
                        <span style={{ fontSize: 13.5, color: "var(--muted)" }}>
                            2021 → Present
                        </span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                        {EXPERIENCES.map((job, i) => (
                            <div
                                key={i}
                                data-reveal
                                className="exp-row"
                                style={{ padding: "30px 0", borderTop: "1px solid var(--line)" }}
                            >
                                <div
                                    style={{ display: "flex", flexDirection: "column", gap: 9 }}
                                >
                                    <span style={{ fontSize: 13, color: "var(--muted)" }}>
                                        {job.period}
                                    </span>
                                    {job.current && (
                                        <span
                                            style={{
                                                display: "inline-flex",
                                                alignItems: "center",
                                                gap: 7,
                                                fontWeight: 500,
                                                fontSize: 11,
                                                color: "var(--accent)",
                                                letterSpacing: ".1em",
                                            }}
                                        >
                                            <span
                                                style={{
                                                    width: 7,
                                                    height: 7,
                                                    borderRadius: "50%",
                                                    background: "var(--accent)",
                                                    animation: "blink 2s infinite",
                                                }}
                                            />
                                            CURRENT
                                        </span>
                                    )}
                                </div>
                                <div>
                                    <h3
                                        style={{
                                            margin: 0,
                                            fontWeight: 600,
                                            fontSize: "clamp(20px,2.3vw,25px)",
                                            letterSpacing: "-.01em",
                                            ...display,
                                        }}
                                    >
                                        {job.role}
                                    </h3>
                                    <p style={{ margin: "7px 0 0", fontSize: 15, color: "var(--muted)" }}>
                                        <span style={{ color: "var(--fg)", fontWeight: 500 }}>
                                            {job.company}
                                        </span>{" "}
                                        · {job.team} · {job.loc}
                                    </p>
                                    <ul
                                        style={{
                                            margin: "18px 0 0",
                                            padding: 0,
                                            listStyle: "none",
                                            display: "flex",
                                            flexDirection: "column",
                                            gap: 11,
                                        }}
                                    >
                                        {job.points.map((pt, j) => (
                                            <li
                                                key={j}
                                                style={{
                                                    position: "relative",
                                                    paddingLeft: 22,
                                                    fontSize: 15,
                                                    lineHeight: 1.6,
                                                    color: "var(--muted)",
                                                }}
                                            >
                                                <span
                                                    style={{
                                                        position: "absolute",
                                                        left: 0,
                                                        top: 8,
                                                        width: 6,
                                                        height: 6,
                                                        background: "var(--accent)",
                                                        transform: "rotate(45deg)",
                                                    }}
                                                />
                                                {pt}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                        <div style={{ borderTop: "1px solid var(--line)" }} />
                    </div>

                    <div
                        data-reveal
                        className="edu-grid"
                        style={{ marginTop: "clamp(40px,6vw,64px)" }}
                    >
                        {EDUCATION.map((ed) => (
                            <div
                                key={ed.school}
                                className="edu-card"
                                style={{
                                    background: "var(--surface)",
                                    border: "1px solid var(--line)",
                                    borderRadius: 14,
                                    padding: 24,
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 8,
                                }}
                            >
                                <span
                                    style={{
                                        fontWeight: 500,
                                        fontSize: 11.5,
                                        color: "var(--accent)",
                                        letterSpacing: ".08em",
                                    }}
                                >
                                    {ed.period}
                                </span>
                                <h4
                                    style={{
                                        margin: "2px 0 0",
                                        fontWeight: 600,
                                        fontSize: 17,
                                        lineHeight: 1.25,
                                        ...display,
                                    }}
                                >
                                    {ed.school}
                                </h4>
                                <p
                                    style={{
                                        margin: 0,
                                        fontSize: 14,
                                        color: "var(--muted)",
                                        lineHeight: 1.5,
                                    }}
                                >
                                    {ed.detail}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Selected Work */}
                <section
                    id="work"
                    style={{
                        scrollMarginTop: 88,
                        paddingBottom: "clamp(66px,11vh,124px)",
                    }}
                >
                    <div
                        data-reveal
                        style={{
                            display: "flex",
                            alignItems: "baseline",
                            justifyContent: "space-between",
                            gap: 20,
                            flexWrap: "wrap",
                            marginBottom: "clamp(34px,5vw,56px)",
                        }}
                    >
                        <div>
                            <Eyebrow>03 / Selected Work</Eyebrow>
                            <h2
                                style={{
                                    margin: "16px 0 0",
                                    fontWeight: 600,
                                    fontSize: "clamp(28px,3.6vw,42px)",
                                    letterSpacing: "-.02em",
                                    ...display,
                                }}
                            >
                                Things I&apos;ve built
                            </h2>
                        </div>
                        <a
                            href={SOCIAL.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-accent"
                            style={{
                                textDecoration: "none",
                                fontSize: 13.5,
                                color: "var(--muted)",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 8,
                            }}
                        >
                            All on GitHub →
                        </a>
                    </div>
                    <WorkCarousel />
                </section>

                {/* Skills */}
                <section
                    id="skills"
                    style={{
                        scrollMarginTop: 88,
                        paddingBottom: "clamp(66px,11vh,124px)",
                    }}
                >
                    <div data-reveal style={{ marginBottom: "clamp(34px,5vw,52px)" }}>
                        <Eyebrow>04 / Toolkit</Eyebrow>
                        <h2
                            style={{
                                margin: "16px 0 0",
                                fontWeight: 600,
                                fontSize: "clamp(28px,3.6vw,42px)",
                                letterSpacing: "-.02em",
                                ...display,
                            }}
                        >
                            Skills &amp; technologies
                        </h2>
                    </div>
                    <div className="skills-grid">
                        {SKILL_GROUPS.map((g) => (
                            <div
                                key={g.name}
                                data-reveal
                                style={{
                                    background: "var(--surface)",
                                    padding: "26px 24px",
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 16,
                                }}
                            >
                                <span
                                    style={{
                                        fontWeight: 500,
                                        fontSize: 11.5,
                                        letterSpacing: ".12em",
                                        textTransform: "uppercase",
                                        color: "var(--accent)",
                                    }}
                                >
                                    {g.name}
                                </span>
                                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                                    {g.items.map((it) => (
                                        <span
                                            key={it}
                                            style={{
                                                fontSize: 13,
                                                color: "var(--fg)",
                                                background: "var(--surface-2)",
                                                border: "1px solid var(--line)",
                                                borderRadius: 8,
                                                padding: "6px 11px",
                                            }}
                                        >
                                            {it}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Contact */}
                <section
                    id="contact"
                    style={{
                        scrollMarginTop: 88,
                        paddingBottom: "clamp(50px,8vh,80px)",
                    }}
                >
                    <div
                        data-reveal
                        style={{
                            background: "var(--surface)",
                            border: "1px solid var(--line)",
                            borderRadius: 24,
                            padding: "clamp(36px,6vw,72px)",
                            position: "relative",
                            overflow: "hidden",
                        }}
                    >
                        <div
                            aria-hidden="true"
                            style={{
                                position: "absolute",
                                bottom: "-40%",
                                left: "-6%",
                                width: 460,
                                height: 460,
                                borderRadius: "50%",
                                background:
                                    "radial-gradient(circle,var(--accent-soft),transparent 66%)",
                                filter: "blur(24px)",
                                pointerEvents: "none",
                            }}
                        />
                        <div style={{ position: "relative" }}>
                            <Eyebrow>05 / Contact</Eyebrow>
                            <h2
                                style={{
                                    margin: "16px 0 0",
                                    fontWeight: 600,
                                    fontSize: "clamp(30px,5vw,58px)",
                                    letterSpacing: "-.025em",
                                    lineHeight: 1.02,
                                    maxWidth: 640,
                                    ...display,
                                }}
                            >
                                Let&apos;s build something solid.
                            </h2>
                            <p
                                style={{
                                    margin: "18px 0 0",
                                    fontSize: "clamp(16px,1.8vw,18.5px)",
                                    lineHeight: 1.6,
                                    color: "var(--muted)",
                                    maxWidth: 520,
                                }}
                            >
                                Open to backend and full-stack roles, and interesting
                                collaborations. The fastest way to reach me is email.
                            </p>
                            <div
                                style={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    alignItems: "center",
                                    gap: 13,
                                    marginTop: 32,
                                }}
                            >
                                <a
                                    href={SOCIAL.email}
                                    className="btn-primary"
                                    style={{
                                        textDecoration: "none",
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 10,
                                        background: "var(--accent)",
                                        color: "var(--on-accent)",
                                        padding: "15px 22px",
                                        borderRadius: 12,
                                        fontWeight: 600,
                                        fontSize: 15,
                                        boxShadow: "var(--shadow)",
                                    }}
                                >
                                    Email me{" "}
                                    <span className="email-addr" style={{ opacity: 0.85 }}>
                                        {EMAIL}
                                    </span>
                                </a>
                                <a
                                    href={SOCIAL.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-outline"
                                    style={{
                                        textDecoration: "none",
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 9,
                                        padding: "15px 20px",
                                        borderRadius: 12,
                                        border: "1px solid var(--line-strong)",
                                        color: "var(--fg)",
                                        fontWeight: 500,
                                        fontSize: 15,
                                    }}
                                >
                                    GitHub
                                </a>
                                <a
                                    href={SOCIAL.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-outline"
                                    style={{
                                        textDecoration: "none",
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 9,
                                        padding: "15px 20px",
                                        borderRadius: 12,
                                        border: "1px solid var(--line-strong)",
                                        color: "var(--fg)",
                                        fontWeight: 500,
                                        fontSize: 15,
                                    }}
                                >
                                    LinkedIn
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 12,
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "26px 0 46px",
                        borderTop: "1px solid var(--line)",
                        color: "var(--faint)",
                        fontSize: 13,
                    }}
                >
                    <span>© {new Date().getFullYear()} Muhammad Daffa Alfandy Prasetyo</span>
                    <span>Yogyakarta, Indonesia · Built with Clash Display &amp; Satoshi</span>
                </footer>
            </main>
        </div>
    );
}
