const publicationsData = window.publicationsData || [];
const certificatesData = window.certificatesData || {};

document.addEventListener("DOMContentLoaded", () => {
    initHeroTitleReveal();
    initNavigation();
    initScrollProgress();
    initCrewOverlay();
    initLiveClock();
    initResearchFilters();
    initCertFilters();
    initMemFilters();
});

/* 1. Hero Giant "PORTFOLIO" Letter Reveal */
function initHeroTitleReveal() {
    const letters = document.querySelectorAll("#home .title span");
    letters.forEach((span, i) => {
        setTimeout(() => {
            span.classList.add("in");
        }, 90 * (i + 1));
    });
}

/* 2. Floating Pill Navigation & ScrollSpy */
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
        const scrollY = window.scrollY + 140;
        sections.forEach(sec => {
            if (scrollY >= sec.offsetTop) {
                current = sec.id;
            }
        });
        navLinks.forEach(link => {
            const href = link.getAttribute("href") || "";
            if (href === "#" + current) {
                link.classList.add("on");
            } else {
                link.classList.remove("on");
            }
        });
    }

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();
}

/* 3. Scroll Progress Bar */
function initScrollProgress() {
    const bar = document.getElementById("progress");
    if (!bar) return;

    function updateProgress() {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
        bar.style.transform = `scaleY(${ratio})`;
    }

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
}

/* 4. Figma-Style Cursor Crew Overlay (Hero Wireframe Animation) */
function initCrewOverlay() {
    const canvas = document.getElementById("crew");
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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

    const crew = [
        { name: "Faculty", color: "#8b5cf6", x: 0.14, y: 0.28, tx: 0.22, ty: 0.36, box: '[data-build="Name"]' },
        { name: "Data", color: "#3b82f6", x: 0.45, y: 0.18, tx: 0.52, ty: 0.24, box: '[data-build="Title"]' },
        { name: "ML", color: "#10b981", x: 0.18, y: 0.72, tx: 0.26, ty: 0.64, box: '[data-build="Buttons"]' },
        { name: "Research", color: "#ec4899", x: 0.55, y: 0.62, tx: 0.49, ty: 0.52, box: null },
        { name: "Trainer", color: "#f97316", x: 0.84, y: 0.54, tx: 0.78, ty: 0.60, box: '[data-build="Focus"]' },
        { name: "Model", color: "#eab308", x: 0.76, y: 0.82, tx: 0.72, ty: 0.76, box: '[data-build="Stat 1"]' }
    ];

    crew.forEach(c => {
        c.px = c.x * width;
        c.py = c.y * height;
    });

    const startTime = performance.now();
    const activeDuration = 6500;

    function drawCursor(x, y, label, color, alpha) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(x, y);

        // Pointer arrow
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(14, 7);
        ctx.lineTo(8, 9);
        ctx.lineTo(5, 16);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
        ctx.lineWidth = 1.3;
        ctx.strokeStyle = "#ffffff";
        ctx.stroke();

        // Name pill
        ctx.font = "600 11px 'Instrument Sans', sans-serif";
        const padX = 8;
        const textW = ctx.measureText(label).width;
        const pillW = textW + padX * 2;
        const pillH = 20;
        const px = 12;
        const py = 12;

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(px, py, pillW, pillH, 6);
        ctx.fill();

        ctx.fillStyle = "#0a0506";
        ctx.textBaseline = "middle";
        ctx.fillText(label, px + padX, py + pillH / 2 + 0.5);
        ctx.restore();
    }

    function drawWireframe(el, color, alpha) {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0 || rect.bottom < 0 || rect.top > height) return;

        ctx.save();
        ctx.globalAlpha = alpha * 0.65;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.strokeRect(rect.left - 4, rect.top - 4, rect.width + 8, rect.height + 8);

        // Dimension tag
        const dim = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
        ctx.font = "600 10px 'Fira Code', monospace";
        const tw = ctx.measureText(dim).width + 10;
        ctx.fillStyle = "#3b82f6";
        ctx.fillRect(rect.left + rect.width / 2 - tw / 2, rect.bottom + 6, tw, 16);
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(dim, rect.left + rect.width / 2, rect.bottom + 14);
        ctx.restore();
    }

    function frame(now) {
        const elapsed = now - startTime;
        if (elapsed > activeDuration || window.scrollY > height * 0.65) {
            ctx.clearRect(0, 0, width, height);
            return;
        }

        ctx.clearRect(0, 0, width, height);

        const fadeOut = elapsed > activeDuration - 1400
            ? Math.max(0, (activeDuration - elapsed) / 1400)
            : Math.min(1, elapsed / 400);

        crew.forEach((c, i) => {
            const t = elapsed * 0.0014 + i * 1.3;
            const targetX = (c.tx + Math.sin(t) * 0.035) * width;
            const targetY = (c.ty + Math.cos(t * 1.15) * 0.03) * height;
            c.px += (targetX - c.px) * 0.05;
            c.py += (targetY - c.py) * 0.05;

            if (c.box && elapsed < 3600) {
                const el = document.querySelector(c.box);
                const boxFade = elapsed < 2600 ? fadeOut : Math.max(0, (3600 - elapsed) / 1000);
                drawWireframe(el, "rgba(255, 255, 255, 0.7)", boxFade);
            }

            drawCursor(c.px, c.py, c.name, c.color, fadeOut);
        });

        requestAnimationFrame(frame);
    }

    if (window.innerWidth > 920) {
        requestAnimationFrame(frame);
    }
}

/* 5. Live IST Clock in Footer */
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

/* 6. Research Publications Search & Filter */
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

/* 7. Certifications Search & Academic Year Filter */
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

/* 8. Professional Memberships Search & Filter */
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

/* 9. Publication Abstract Modal */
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

/* 10. Certificate Viewer Modal */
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
