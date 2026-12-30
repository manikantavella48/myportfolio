const publicationsData = window.publicationsData || [];
const certificatesData = window.certificatesData || {};

const hand = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5, active: false };
window.addEventListener("pointermove", e => {
    hand.x = e.clientX;
    hand.y = e.clientY;
    hand.active = true;
}, { passive: true });

document.addEventListener("DOMContentLoaded", () => {
    initIntroAndCrew();
    initLiquidLenses();
    initGlassTiltAndSheen();
    initHeroTitleReveal();
    initNavigation();
    initDualScrollProgress();
    initStoryLighting();
    initDeskHologram();
    initOrbitalRing();
    initJourneyRoad();
    initTeamVortex();
    initLiveClock();
    initResearchFilters();
    initCertFilters();
    initMemFilters();
});

/* 1. SVG Liquid-Glass Lens Filters (#lenses) */
function initLiquidLenses() {
    const svg = document.getElementById("lenses");
    if (!svg) return;
    if (window.innerWidth <= 920) return;

    const ns = "http://www.w3.org/2000/svg";
    const targets = document.querySelectorAll("nav.pill-nav, #home .right .card, #home .btn");

    targets.forEach((el, idx) => {
        const rect = el.getBoundingClientRect();
        const w = Math.max(80, Math.round(rect.width || 160));
        const h = Math.max(40, Math.round(rect.height || 48));
        const r = el.tagName === "NAV" || el.classList.contains("btn") ? Math.round(h / 2) : 18;

        const mapSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'><defs><linearGradient id='gx' x1='0' y1='0' x2='1' y2='0'><stop offset='0%' stop-color='#000'/><stop offset='100%' stop-color='#f00'/></linearGradient><linearGradient id='gy' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#000'/><stop offset='100%' stop-color='#0f0'/></linearGradient></defs><rect width='${w}' height='${h}' rx='${r}' fill='url(#gx)'/><rect width='${w}' height='${h}' rx='${r}' fill='url(#gy)' style='mix-blend-mode:screen'/><rect x='4' y='4' width='${w - 8}' height='${h - 8}' rx='${Math.max(4, r - 4)}' fill='#808000' style='filter:blur(5px)'/></svg>`;
        const dataUri = "data:image/svg+xml;utf8," + encodeURIComponent(mapSvg);

        const filter = document.createElementNS(ns, "filter");
        filter.setAttribute("id", `lens${idx}`);
        filter.setAttribute("color-interpolation-filters", "sRGB");

        const feImg = document.createElementNS(ns, "feImage");
        feImg.setAttribute("href", dataUri);
        feImg.setAttribute("result", "map");

        const feDisp = document.createElementNS(ns, "feDisplacementMap");
        feDisp.setAttribute("in", "SourceGraphic");
        feDisp.setAttribute("in2", "map");
        feDisp.setAttribute("scale", "-28");
        feDisp.setAttribute("xChannelSelector", "R");
        feDisp.setAttribute("yChannelSelector", "G");

        filter.appendChild(feImg);
        filter.appendChild(feDisp);
        svg.appendChild(filter);

        const blurPx = el.tagName === "NAV" ? 4 : 6;
        el.style.backdropFilter = `url(#lens${idx}) blur(${blurPx}px) saturate(1.45)`;
    });
}

/* 2. Pointer Sheen & Subtle 3D Tilt on Cards */
function initGlassTiltAndSheen() {
    const cards = document.querySelectorAll(".card");
    cards.forEach(card => {
        card.addEventListener("pointermove", e => {
            const rect = card.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width;
            const py = (e.clientY - rect.top) / rect.height;
            card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
            card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
            if (window.innerWidth > 920 && !card.classList.contains("pc")) {
                const rx = ((0.5 - py) * 6).toFixed(2);
                const ry = ((px - 0.5) * 6).toFixed(2);
                card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
            }
        });
        card.addEventListener("pointerleave", () => {
            if (!card.classList.contains("pc")) {
                card.style.transform = "";
            }
        });
    });
}

/* 3. Hero Giant "PORTFOLIO" Letter Reveal */
function initHeroTitleReveal() {
    const letters = document.querySelectorAll("#home .title span");
    letters.forEach((span, i) => {
        setTimeout(() => {
            span.classList.add("in");
        }, 280 + 85 * i);
    });
}

/* 4. Floating Pill Navigation & ScrollSpy */
function initNavigation() {
    const mobileToggle = document.getElementById("mobile-toggle");
    const navItems = document.getElementById("nav-items");
    const navLinks = document.querySelectorAll("nav.pill-nav a.nav-link");
    const sections = document.querySelectorAll("main section[id]");

    if (mobileToggle && navItems) {
        mobileToggle.addEventListener("click", () => {
            navItems.classList.toggle("open");
        });
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                navItems.classList.remove("open");
            });
        });
    }

    function updateActiveNav() {
        let current = "home";
        const scrollY = window.scrollY + 150;
        sections.forEach(sec => {
            if (sec.id && scrollY >= sec.offsetTop) {
                current = sec.id;
            }
        });
        navLinks.forEach(link => {
            const href = link.getAttribute("href") || "";
            link.classList.toggle("on", href === "#" + current);
        });
    }

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();
}

/* 5. Dual Opposite Scroll Progress Bars (#progress left + #progress2 right) */
function initDualScrollProgress() {
    const bar1 = document.getElementById("progress");
    const bar2 = document.getElementById("progress2");
    if (!bar1 || !bar2) return;

    function updateProgress() {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const p = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
        const p1 = Math.min(1, p * 2);
        const p2 = Math.max(0, Math.min(1, p * 2 - 1));
        bar1.style.transform = `scaleY(${p1})`;
        bar2.style.transform = `scaleY(${p2})`;
    }

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
}

/* 6. Intro 46-Cursor Spiral Swarm + 13-Cursor Build Crew + Click-to-Summon */
function initIntroAndCrew() {
    const introEl = document.getElementById("intro");
    const canvas = document.getElementById("crew");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let introDismissed = false;
    function dismissIntro() {
        if (introDismissed) return;
        introDismissed = true;
        if (introEl) introEl.classList.add("off");
    }

    if (introEl) {
        setTimeout(dismissIntro, reduced ? 200 : 1550);
        ["pointerdown", "wheel", "keydown", "touchmove"].forEach(evt => {
            window.addEventListener(evt, dismissIntro, { once: true, passive: true });
        });
    }

    // Stat count-up helper
    function animateStat(el) {
        const b = el.querySelector("b[data-count]");
        if (!b || b.dataset.counted) return;
        b.dataset.counted = "1";
        const target = parseInt(b.getAttribute("data-count"), 10) || 0;
        const suffix = b.getAttribute("data-end") || "";
        const start = performance.now();
        const dur = 950;
        function step(now) {
            const k = Math.min(1, (now - start) / dur);
            const val = Math.round(target * (1 - Math.pow(1 - k, 3)));
            b.textContent = val + suffix;
            if (k < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }

    // Scroll-triggered [data-build] reveals
    const buildEls = Array.from(document.querySelectorAll("[data-build]"));
    buildEls.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.92) {
            el.classList.add("wait");
        } else {
            el.classList.add("built");
            if (el.classList.contains("stat")) animateStat(el);
        }
    });

    if (!canvas || reduced) {
        buildEls.forEach(el => {
            el.classList.remove("wait");
            el.classList.add("built");
        });
        return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const palette = [
        "#3b82f6", "#ec4899", "#10b981", "#8b5cf6", "#f97316",
        "#06b6d4", "#eab308", "#ef4444", "#a855f7", "#14b8a6",
        "#f59e0b", "#6366f1", "#22c55e"
    ];
    const names = [
        "Data", "Features", "Model", "Trainer", "Tester",
        "Critic", "Metrics", "Deploy", "Tuner", "Vision",
        "Signal", "Python", "Notebook"
    ];
    const actions = ["typing", "materializing", "filling in", "reviewing", "selecting", "blocking out"];

    const crew = names.map((name, i) => ({
        name,
        color: palette[i % palette.length],
        say: "",
        sayUntil: 0,
        x: (0.1 + 0.8 * ((i * 37 % 100) / 100)) * width,
        y: (0.15 + 0.7 * ((i * 53 % 100) / 100)) * height,
        ax: i < 6 ? (i % 2 === 0 ? 0.14 + (i * 0.04) : 0.74 + ((i - 1) * 0.03)) : 0.1 + ((i * 19 % 80) / 100),
        ay: 0.16 + ((i * 23 % 70) / 100),
        tx: 0,
        ty: 0,
        trail: [],
        activeBox: null,
        boxUntil: 0
    }));

    // Assign build targets to crew when scrolled into view
    let nextCursor = 0;
    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            io.unobserve(el);
            el.classList.remove("wait");
            el.classList.add("built");
            if (el.classList.contains("stat")) animateStat(el);

            if (window.innerWidth > 920) {
                const c = crew[nextCursor % crew.length];
                nextCursor++;
                const r = el.getBoundingClientRect();
                c.tx = Math.min(width - 90, Math.max(40, r.left + r.width * 0.65));
                c.ty = Math.min(height - 50, Math.max(40, r.top + r.height * 0.45));
                c.say = actions[nextCursor % actions.length];
                c.sayUntil = performance.now() + 1800;
                if (!el.closest("#home") || el.getAttribute("data-build") !== "Title") {
                    c.activeBox = el;
                    c.boxUntil = performance.now() + 1350;
                }
            }
        });
    }, { threshold: 0.12 });

    buildEls.forEach(el => {
        if (el.classList.contains("wait")) io.observe(el);
    });

    // Click-to-summon crew cursors ("hi!")
    window.addEventListener("pointerdown", e => {
        if (e.target.closest("a, button, input, textarea, .card, nav, .modal")) return;
        const now = performance.now();
        crew.slice(0, 7).forEach((c, i) => {
            const ang = (i / 7) * Math.PI * 2;
            const rad = 54 + (i % 2) * 28;
            c.tx = Math.min(width - 80, Math.max(30, e.clientX + Math.cos(ang) * rad));
            c.ty = Math.min(height - 40, Math.max(30, e.clientY + Math.sin(ang) * rad));
            c.say = i % 2 === 0 ? "hi!" : "ready";
            c.sayUntil = now + 2000;
        });
    });

    function drawArrow(x, y, color, alpha, scale = 1, angle = 0) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(x, y);
        if (angle) ctx.rotate(angle);
        ctx.scale(scale, scale);
        ctx.shadowColor = color;
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(14, 7);
        ctx.lineTo(8, 9);
        ctx.lineTo(5, 16);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = "#ffffff";
        ctx.stroke();
        ctx.restore();
    }

    function drawCursorWithPills(c, alpha, now) {
        drawArrow(c.x, c.y, c.color, alpha);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = "600 11px 'Instrument Sans', sans-serif";
        const padX = 7;
        const lw = ctx.measureText(c.name).width;
        const pw = lw + padX * 2;
        const ph = 19;
        const px = c.x + 12;
        const py = c.y + 12;

        ctx.fillStyle = c.color;
        ctx.beginPath();
        ctx.roundRect(px, py, pw, ph, 6);
        ctx.fill();

        ctx.fillStyle = "#0a0506";
        ctx.textBaseline = "middle";
        ctx.fillText(c.name, px + padX, py + ph / 2 + 0.5);

        if (c.say && now < c.sayUntil) {
            const sw = ctx.measureText(c.say).width + 12;
            ctx.fillStyle = "rgba(10, 5, 6, 0.9)";
            ctx.strokeStyle = "rgba(255,255,255,0.22)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(px + pw + 5, py, sw, ph, 6);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = "#fff6f2";
            ctx.fillText(c.say, px + pw + 11, py + ph / 2 + 0.5);
        }
        ctx.restore();
    }

    function drawBox(el, now, until) {
        if (!el || now > until) return;
        const r = el.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0 || r.bottom < 0 || r.top > height) return;
        const alpha = Math.min(1, (until - now) / 500) * 0.65;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
        ctx.lineWidth = 1;
        ctx.strokeRect(r.left - 3, r.top - 3, r.width + 6, r.height + 6);

        const dim = `${Math.round(r.width)} × ${Math.round(r.height)}`;
        ctx.font = "600 10px 'Fira Code', monospace";
        const tw = ctx.measureText(dim).width + 10;
        ctx.fillStyle = "#3b82f6";
        ctx.fillRect(r.left + r.width / 2 - tw / 2, r.bottom + 5, tw, 15);
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(dim, r.left + r.width / 2, r.bottom + 12.5);
        ctx.restore();
    }

    const startTime = performance.now();
    const swarmCount = 46;

    function frame(now) {
        const elapsed = now - startTime;
        ctx.clearRect(0, 0, width, height);

        // Intro 46-cursor golden-angle spiral swarm
        if (!introDismissed && elapsed < 1650) {
            const age = elapsed / 1000;
            const cx = width / 2;
            const cy = height / 2;
            for (let i = 0; i < swarmCount; i++) {
                const col = palette[i % palette.length];
                const baseAngle = i * 2.39996 + age * 1.9;
                for (let g = 3; g >= 0; g--) {
                    const t = Math.max(0, age - g * 0.03);
                    const radius = Math.max(46, (1 - t / 1.55) * Math.min(width, height) * 0.56);
                    const a = baseAngle - g * 0.14;
                    const px = cx + Math.cos(a) * radius;
                    const py = cy + Math.sin(a) * radius;
                    const alpha = (g === 0 ? 0.95 : 0.22 * (4 - g) / 3);
                    drawArrow(px, py, col, alpha, 1, a + Math.PI * 0.75);
                }
            }
            requestAnimationFrame(frame);
            return;
        }

        if (window.innerWidth > 920) {
            const onHero = window.scrollY < height * 0.55;
            // Show 6 primary cursors cleanly on Hero, or 8 wandering smoothly across sections
            const visibleCount = onHero ? 6 : 7;

            for (let i = 0; i < visibleCount; i++) {
                const c = crew[i];
                if (now >= c.sayUntil) {
                    const t = elapsed * 0.0011 + i * 1.37;
                    const scrollShift = Math.sin(window.scrollY * 0.003 + i) * 0.025;
                    // Keep cursors away from the Hero center portrait (0.36..0.64 x)
                    let baseAx = c.ax;
                    if (onHero && baseAx > 0.34 && baseAx < 0.66) {
                        baseAx = i % 2 === 0 ? 0.24 : 0.76;
                    }
                    c.tx = (baseAx + Math.sin(t) * 0.045) * width;
                    c.ty = (c.ay + Math.cos(t * 1.13) * 0.035 + scrollShift) * height;
                }

                const dx = c.tx - c.x;
                const dy = c.ty - c.y;
                const speed = Math.hypot(dx, dy);
                c.x += dx * 0.055;
                c.y += dy * 0.055;

                if (speed > 24) {
                    c.trail.push({ x: c.x, y: c.y });
                    if (c.trail.length > 4) c.trail.shift();
                } else if (c.trail.length) {
                    c.trail.shift();
                }

                if (c.activeBox && now < c.boxUntil) {
                    drawBox(c.activeBox, now, c.boxUntil);
                }

                c.trail.forEach((pt, ti) => {
                    drawArrow(pt.x, pt.y, c.color, 0.14 * (ti + 1));
                });

                const alpha = onHero ? 0.94 : 0.78;
                drawCursorWithPills(c, alpha, now);
            }
        }

        requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
}

/* 7. #story Word-by-Word Scroll Illumination */
function initStoryLighting() {
    const story = document.getElementById("story");
    if (!story) return;
    const text = story.textContent.trim();
    const words = text.split(/\s+/);
    story.innerHTML = words.map(w => `<span class="sw" style="opacity:0.38">${w}</span>`).join(" ");
    const spans = Array.from(story.querySelectorAll(".sw"));

    function light() {
        const r = story.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
        const litCount = Math.floor(progress * spans.length);
        spans.forEach((sp, i) => {
            sp.style.opacity = i <= litCount ? "1" : "0.38";
        });
    }

    window.addEventListener("scroll", light, { passive: true });
    light();
}

/* 8. Holographic Desk Projection on #about Photo (canvas#live) */
function initDeskHologram() {
    const canvas = document.getElementById("live");
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const lines = [
        "class DataResearcher:",
        "  role = 'Asst. Prof'",
        "  phd  = 'GMRIT (CSE)'",
        "  ai   = ['ML', 'DL']",
        "  pubs = 6 # Springer/AIP"
    ];
    const sparks = Array.from({ length: 18 }, (_, i) => ({
        x: 0.56 + ((i * 17) % 36) / 100,
        y: 0.45 + ((i * 29) % 40) / 100,
        vy: 0.0005 + (i % 4) * 0.00025,
        r: 1.2 + (i % 3) * 0.7
    }));

    function draw(now) {
        const rect = canvas.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) {
            requestAnimationFrame(draw);
            return;
        }
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (canvas.width !== Math.round(rect.width * dpr)) {
            canvas.width = Math.round(rect.width * dpr);
            canvas.height = Math.round(rect.height * dpr);
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const w = rect.width;
        const h = rect.height;
        ctx.clearRect(0, 0, w, h);

        // Subtle crimson holographic beam from laptop on bottom-right
        const flicker = 0.85 + Math.sin(now * 0.006) * 0.15;
        const grad = ctx.createLinearGradient(w * 0.72, h * 0.78, w * 0.72, h * 0.15);
        grad.addColorStop(0, `rgba(255, 42, 35, ${0.22 * flicker})`);
        grad.addColorStop(1, "rgba(255, 42, 35, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(w * 0.62, h * 0.78);
        ctx.lineTo(w * 0.86, h * 0.78);
        ctx.lineTo(w * 0.94, h * 0.14);
        ctx.lineTo(w * 0.54, h * 0.14);
        ctx.closePath();
        ctx.fill();

        // Floating glass code card on right side (clear of face)
        const bx = w * 0.54;
        const by = h * 0.14 + Math.sin(now * 0.002) * 3;
        const bw = w * 0.41;
        const bh = h * 0.34;
        ctx.save();
        ctx.fillStyle = "rgba(15, 6, 8, 0.76)";
        ctx.strokeStyle = "rgba(255, 90, 80, 0.55)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 10);
        ctx.fill();
        ctx.stroke();

        const totalChars = lines.join("\n").length;
        const typed = Math.floor(((now * 0.025) % (totalChars + 40)));
        let remaining = typed;
        ctx.font = `600 ${Math.max(9, Math.round(w * 0.022))}px 'Fira Code', monospace`;
        ctx.textBaseline = "top";
        lines.forEach((line, li) => {
            if (remaining <= 0) return;
            const slice = line.slice(0, remaining);
            remaining -= line.length + 1;
            ctx.fillStyle = li === 0 ? "#ff9d94" : "#fff6f2";
            ctx.fillText(slice, bx + 10, by + 10 + li * (bh / 6));
        });
        ctx.restore();

        // Rising holographic sparks
        sparks.forEach(sp => {
            sp.y -= sp.vy;
            if (sp.y < 0.14) sp.y = 0.78;
            ctx.fillStyle = "rgba(255, 140, 125, 0.7)";
            ctx.beginPath();
            ctx.arc(sp.x * w, sp.y * h, sp.r, 0, Math.PI * 2);
            ctx.fill();
        });

        requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
}

/* 9. 3D Orbital Publication Carousel (.ring + canvas#orbit) */
function initOrbitalRing() {
    const ring = document.getElementById("pub-ring");
    const orbitCanvas = document.getElementById("orbit");
    if (!ring || !orbitCanvas) return;

    const cards = Array.from(ring.querySelectorAll(".pc.card"));
    if (!cards.length) return;

    const ctx = orbitCanvas.getContext("2d");
    let angle = 0;
    let dragging = false;
    let lastX = 0;
    let velocity = 0;
    let dragged = false;

    ring.addEventListener("pointerdown", e => {
        dragging = true;
        dragged = false;
        lastX = e.clientX;
    });
    window.addEventListener("pointermove", e => {
        if (!dragging) return;
        const dx = e.clientX - lastX;
        if (Math.abs(dx) > 4) dragged = true;
        lastX = e.clientX;
        velocity = dx * 0.005;
        angle += velocity;
    });
    window.addEventListener("pointerup", () => {
        dragging = false;
    });

    cards.forEach(card => {
        card.addEventListener("click", e => {
            if (dragged) {
                e.stopImmediatePropagation();
                e.preventDefault();
            }
        }, true);
    });

    function frame() {
        const rect = ring.getBoundingClientRect();
        const w = rect.width;
        const h = rect.height;
        if (w > 0 && h > 0) {
            if (!dragging) {
                angle += 0.0032 + velocity;
                velocity *= 0.94;
            }

            if (ctx) {
                const dpr = Math.min(window.devicePixelRatio || 1, 2);
                if (orbitCanvas.width !== Math.round(w * dpr)) {
                    orbitCanvas.width = Math.round(w * dpr);
                    orbitCanvas.height = Math.round(h * dpr);
                }
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                ctx.clearRect(0, 0, w, h);

                [0.42, 0.34, 0.25].forEach((scale, idx) => {
                    ctx.strokeStyle = `rgba(255, 42, 35, ${0.22 - idx * 0.05})`;
                    ctx.lineWidth = 1.2;
                    ctx.beginPath();
                    ctx.ellipse(w / 2, h / 2 + 16, w * scale, h * (scale * 0.62), 0, 0, Math.PI * 2);
                    ctx.stroke();
                });
            }

            const rx = Math.min(w * 0.36, 420);
            const ry = 48;
            let frontIdx = 0;
            let bestZ = -Infinity;

            cards.forEach((card, i) => {
                const a = angle + (i / cards.length) * Math.PI * 2;
                const x = Math.sin(a) * rx;
                const z = Math.cos(a);
                const y = (1 - z) * ry * 0.5 - 12;
                const scale = 0.72 + ((z + 1) / 2) * 0.32;
                const opacity = 0.38 + ((z + 1) / 2) * 0.62;

                card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
                card.style.opacity = opacity.toFixed(2);
                card.style.zIndex = String(Math.round((z + 1) * 20));
                card.classList.remove("front");

                if (z > bestZ) {
                    bestZ = z;
                    frontIdx = i;
                }
            });
            cards[frontIdx].classList.add("front");
        }
        requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
}

/* 10. Journey S-Wave Road & Animated Crimson Path (canvas#path) */
function initJourneyRoad() {
    const road = document.querySelector("#journey .road");
    const canvas = document.getElementById("path");
    if (!road || !canvas) return;

    const dots = Array.from(road.querySelectorAll("li > i"));
    const ctx = canvas.getContext("2d");
    if (!ctx || dots.length < 2) return;

    function draw() {
        const rr = road.getBoundingClientRect();
        if (rr.width <= 0 || window.innerWidth <= 1120) {
            dots.forEach(d => d.classList.add("lit"));
            return;
        }
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(rr.width * dpr);
        canvas.height = Math.round(rr.height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, rr.width, rr.height);

        const pts = dots.map(d => {
            const dr = d.getBoundingClientRect();
            return {
                x: dr.left - rr.left + dr.width / 2,
                y: dr.top - rr.top + dr.height / 2
            };
        });

        // Build smooth piecewise path
        function traceSpline() {
            ctx.beginPath();
            ctx.moveTo(pts[0].x, pts[0].y);
            for (let i = 0; i < pts.length - 1; i++) {
                const p0 = pts[i];
                const p1 = pts[i + 1];
                const mx = (p0.x + p1.x) / 2;
                ctx.bezierCurveTo(mx, p0.y, mx, p1.y, p1.x, p1.y);
            }
        }

        // Dashed muted baseline
        ctx.save();
        ctx.setLineDash([7, 8]);
        ctx.strokeStyle = "rgba(201, 185, 182, 0.35)";
        ctx.lineWidth = 2.5;
        traceSpline();
        ctx.stroke();
        ctx.restore();

        // Scroll progress along journey
        const vh = window.innerHeight;
        const p = Math.min(1, Math.max(0, (vh * 0.78 - rr.top) / (rr.height * 0.9)));
        const maxX = pts[0].x + (pts[pts.length - 1].x - pts[0].x) * p;

        // Glowing crimson lit line clipped to scroll progress
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, maxX, rr.height);
        ctx.clip();
        ctx.shadowColor = "#ff2a23";
        ctx.shadowBlur = 16;
        ctx.strokeStyle = "#ff2a23";
        ctx.lineWidth = 4;
        traceSpline();
        ctx.stroke();
        ctx.restore();

        dots.forEach((d, idx) => {
            d.classList.toggle("lit", pts[idx].x <= maxX + 12);
        });
    }

    window.addEventListener("scroll", draw, { passive: true });
    window.addEventListener("resize", draw);
    draw();
}

/* 11. 90-Cursor Fibonacci Vortex in #contact (canvas#team) */
function initTeamVortex() {
    const canvas = document.getElementById("team");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const palette = ["#ff2a23", "#3b82f6", "#ec4899", "#10b981", "#f97316", "#eab308", "#8b5cf6", "#06b6d4"];
    const count = 90;

    function draw(now) {
        const rect = canvas.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0 || rect.bottom < 0 || rect.top > window.innerHeight) {
            requestAnimationFrame(draw);
            return;
        }
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (canvas.width !== Math.round(rect.width * dpr)) {
            canvas.width = Math.round(rect.width * dpr);
            canvas.height = Math.round(rect.height * dpr);
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const w = rect.width;
        const h = rect.height;
        const cx = w / 2;
        const cy = h / 2;
        const maxR = Math.min(w, h) * 0.44;
        ctx.clearRect(0, 0, w, h);

        const localMx = hand.active ? hand.x - rect.left : cx;
        const localMy = hand.active ? hand.y - rect.top : cy;

        for (let i = 1; i <= count; i++) {
            const a = i * 2.39996 + now / 8000;
            const r = Math.sqrt(i / count) * maxR;
            const x = cx + Math.cos(a) * r;
            const y = cy + Math.sin(a) * r;
            const aim = Math.atan2(localMy - y, localMx - x);
            const col = palette[i % palette.length];

            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(aim + Math.PI * 0.35);
            ctx.shadowColor = col;
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.moveTo(0, -7);
            ctx.lineTo(5, 6);
            ctx.lineTo(0, 3);
            ctx.lineTo(-5, 6);
            ctx.closePath();
            ctx.fillStyle = col;
            ctx.fill();
            ctx.restore();
        }

        requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
}

/* 12. Live IST Clock in Footer */
function initLiveClock() {
    const el = document.getElementById("live-ist-time");
    if (!el) return;

    function tick() {
        try {
            const formatted = new Intl.DateTimeFormat("en-GB", {
                timeZone: "Asia/Kolkata",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false
            }).format(new Date());
            el.textContent = `${formatted} IST`;
        } catch (e) {
            el.textContent = "IST";
        }
    }

    tick();
    setInterval(tick, 1000);
}

/* 13. Research Publications Search & Filter */
function initResearchFilters() {
    const filterBtns = document.querySelectorAll("#research .filter-btn");
    const searchInput = document.getElementById("paper-search");
    const pubCards = document.querySelectorAll("#publications-grid .pub-card");
    if (!filterBtns.length || !pubCards.length) return;

    let activeFilter = "all";

    function filterPapers() {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
        pubCards.forEach(card => {
            const publisher = card.getAttribute("data-publisher");
            const textContent = card.innerText.toLowerCase();
            const matchesFilter = activeFilter === "all" || publisher === activeFilter;
            const matchesQuery = query === "" || textContent.includes(query);
            card.style.display = matchesFilter && matchesQuery ? "flex" : "none";
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeFilter = btn.getAttribute("data-filter");
            filterPapers();
        });
    });

    if (searchInput) searchInput.addEventListener("input", filterPapers);
}

/* 14. Certifications Search & Academic Year Filter */
function initCertFilters() {
    const certFilterBtns = document.querySelectorAll("#certifications .cert-filter-btn");
    const certSearchInput = document.getElementById("cert-search");
    const certCards = document.querySelectorAll("#certifications-grid .cert-card");
    if (!certFilterBtns.length || !certCards.length) return;

    let activeCertFilter = "all";

    function filterCerts() {
        const query = certSearchInput ? certSearchInput.value.toLowerCase().trim() : "";
        certCards.forEach(card => {
            const yearGroup = card.getAttribute("data-year");
            const textContent = card.innerText.toLowerCase();
            const matchesFilter = activeCertFilter === "all" || yearGroup === activeCertFilter;
            const matchesQuery = query === "" || textContent.includes(query);
            card.style.display = matchesFilter && matchesQuery ? "flex" : "none";
        });
    }

    certFilterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            certFilterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeCertFilter = btn.getAttribute("data-cert-filter");
            filterCerts();
        });
    });

    if (certSearchInput) certSearchInput.addEventListener("input", filterCerts);
}

/* 15. Professional Memberships Search & Filter */
function initMemFilters() {
    const memFilterBtns = document.querySelectorAll("#memberships .mem-filter-btn");
    const memSearchInput = document.getElementById("mem-search");
    const memCards = document.querySelectorAll("#memberships-grid .mem-card");
    if (!memFilterBtns.length || !memCards.length) return;

    let activeMemFilter = "all";

    function filterMemberships() {
        const query = memSearchInput ? memSearchInput.value.toLowerCase().trim() : "";
        memCards.forEach(card => {
            const category = card.getAttribute("data-category");
            const textContent = card.innerText.toLowerCase();
            const matchesFilter = activeMemFilter === "all" || category === activeMemFilter;
            const matchesQuery = query === "" || textContent.includes(query);
            card.style.display = matchesFilter && matchesQuery ? "flex" : "none";
        });
    }

    memFilterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            memFilterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeMemFilter = btn.getAttribute("data-mem-filter");
            filterMemberships();
        });
    });

    if (memSearchInput) memSearchInput.addEventListener("input", filterMemberships);
}

/* 16. Publication Abstract Modal */
function openPaperModal(index) {
    const paper = publicationsData[index];
    if (!paper) return;

    const modal = document.getElementById("paper-modal");
    const modalHeader = document.getElementById("modal-header");
    const modalBody = document.getElementById("modal-body");

    const badgeText = paper.venue || paper.type || "Research Publication";

    modalHeader.innerHTML = `
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin-bottom:10px;">
            <span class="pub-badge">${badgeText}</span>
            <span class="date-chip"><i class="fa-regular fa-calendar-days"></i> ${paper.date || ""}</span>
        </div>
        <h2 style="font-size:21px; line-height:1.35; color:#fff6f2;">${paper.title}</h2>
    `;

    modalBody.innerHTML = `
        <div style="display:grid; gap:8px; margin-bottom:18px; font-size:14.5px; color:#c9b9b6;">
            <p><i class="fa-solid fa-user-pen" style="color:#ff5a50;"></i> <strong style="color:#fff6f2;">Authors:</strong> ${paper.authors || ""}</p>
            <p><i class="fa-solid fa-book-open" style="color:#ff5a50;"></i> <strong style="color:#fff6f2;">Venue:</strong> ${paper.venue || ""}</p>
            ${paper.doi ? `<p style="font-family:'Fira Code', monospace;"><i class="fa-solid fa-fingerprint" style="color:#ff5a50;"></i> <strong style="color:#fff6f2;">DOI:</strong> ${paper.doi}</p>` : ""}
            ${paper.link ? `<p style="font-family:'Fira Code', monospace;"><i class="fa-solid fa-link" style="color:#ff5a50;"></i> <a href="${paper.link}" target="_blank" rel="noopener noreferrer" style="color:#ff9d94; word-break:break-all;">${paper.link} <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:11px;"></i></a></p>` : ""}
        </div>
        <div style="background:#0a0506; border:1px solid #4a2f2f; padding:18px; border-radius:14px; font-size:15px; color:#c9b9b6; line-height:1.7;">
            <strong style="color:#fff6f2; display:block; margin-bottom:8px; font-family:'Fira Code', monospace; font-size:13px; text-transform:uppercase; letter-spacing:0.1em;">
                Abstract
            </strong>
            ${paper.abstract || "No abstract available."}
        </div>
    `;

    modal.classList.add("active");
}

function closePaperModal() {
    const modal = document.getElementById("paper-modal");
    if (modal) modal.classList.remove("active");
}

/* 17. Certificate Viewer Modal */
function openCertModal(key) {
    const cert = certificatesData[key];
    if (!cert) return;

    const modal = document.getElementById("cert-modal");
    const modalHeader = document.getElementById("cert-modal-header");
    const modalBody = document.getElementById("cert-modal-body");

    modalHeader.innerHTML = `
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin-bottom:10px;">
            <span class="pub-badge">${cert.type || "Certificate"}</span>
            <span class="date-chip"><i class="fa-regular fa-calendar-days"></i> ${cert.date || ""}</span>
            ${cert.academicYear ? `<span class="badge-chip">AY: ${cert.academicYear}</span>` : ""}
        </div>
        <h2 style="font-size:21px; line-height:1.35; color:#fff6f2; margin-bottom:6px;">${cert.title}</h2>
        <p style="color:#c9b9b6; font-size:14.5px;">
            <i class="fa-solid fa-building-columns" style="color:#ff5a50;"></i> <strong style="color:#fff6f2;">${cert.institution || ""}</strong>
        </p>
    `;

    let viewerHtml = "";
    if (cert.file) {
        if (cert.fileType === "pdf") {
            viewerHtml = `
                <div style="margin-bottom:18px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:8px;">
                        <span style="font-family:'Fira Code', monospace; font-size:13px; color:#ff9d94;">
                            <i class="fa-solid fa-file-pdf"></i> Certificate Document Preview
                        </span>
                        <div style="display:flex; gap:8px;">
                            <a href="${cert.file}" target="_blank" class="btn-link">
                                <i class="fa-solid fa-arrow-up-right-from-square"></i> Open Fullscreen
                            </a>
                            <a href="${cert.file}" download class="btn-link">
                                <i class="fa-solid fa-download"></i> Download PDF
                            </a>
                        </div>
                    </div>
                    <iframe src="${cert.file}#toolbar=0" style="width:100%; height:480px; border:1px solid #4a2f2f; border-radius:12px; background:#070304;"></iframe>
                </div>
            `;
        } else {
            viewerHtml = `
                <div style="margin-bottom:18px; text-align:center;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:8px;">
                        <span style="font-family:'Fira Code', monospace; font-size:13px; color:#ff9d94;">
                            <i class="fa-solid fa-file-image"></i> Certificate Image Preview
                        </span>
                        <div style="display:flex; gap:8px;">
                            <a href="${cert.file}" target="_blank" class="btn-link">
                                <i class="fa-solid fa-arrow-up-right-from-square"></i> Open Fullscreen
                            </a>
                            <a href="${cert.file}" download class="btn-link">
                                <i class="fa-solid fa-download"></i> Download Image
                            </a>
                        </div>
                    </div>
                    <div style="background:#070304; border:1px solid #4a2f2f; padding:12px; border-radius:12px;">
                        <img src="${cert.file}" alt="${cert.title}" style="max-width:100%; max-height:480px; margin:auto; object-fit:contain; border-radius:8px;">
                    </div>
                </div>
            `;
        }
    }

    let metaDetails = "";
    if (cert.signatories) {
        metaDetails += `<p style="color:#c9b9b6; margin-bottom:6px;"><i class="fa-solid fa-signature" style="color:#ff5a50;"></i> <strong style="color:#fff6f2;">Signatories / Authorities:</strong> ${cert.signatories}</p>`;
    }
    if (cert.certId) {
        metaDetails += `<p style="font-family:'Fira Code', monospace; color:#ff9d94; margin-bottom:6px;"><i class="fa-solid fa-fingerprint"></i> <strong>Certificate ID:</strong> ${cert.certId}</p>`;
    }
    if (cert.department) {
        metaDetails += `<p style="color:#c9b9b6; margin-bottom:6px;"><i class="fa-solid fa-sitemap" style="color:#ff5a50;"></i> <strong style="color:#fff6f2;">Department / Unit:</strong> ${cert.department}</p>`;
    }
    if (cert.organization) {
        metaDetails += `<p style="color:#c9b9b6; margin-bottom:6px;"><i class="fa-solid fa-landmark" style="color:#ff5a50;"></i> <strong style="color:#fff6f2;">Organization:</strong> ${cert.organization}</p>`;
    }

    modalBody.innerHTML = `
        ${viewerHtml}
        <div style="background:#0a0506; border:1px solid #4a2f2f; padding:16px; border-radius:14px; font-size:14.5px; line-height:1.6;">
            <strong style="color:#fff6f2; display:block; margin-bottom:8px; font-family:'Fira Code', monospace; font-size:12.5px; text-transform:uppercase; letter-spacing:0.1em;">
                Certificate Verification Details
            </strong>
            ${metaDetails || "<p style='color:#c9b9b6;'>Verified academic credential.</p>"}
        </div>
    `;

    modal.classList.add("active");
}

function closeCertModal() {
    const modal = document.getElementById("cert-modal");
    if (modal) modal.classList.remove("active");
}

window.addEventListener("click", (e) => {
    const paperModal = document.getElementById("paper-modal");
    const certModal = document.getElementById("cert-modal");
    if (e.target === paperModal) closePaperModal();
    if (e.target === certModal) closeCertModal();
});

window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closePaperModal();
        closeCertModal();
    }
});
