const papersData = [
    {
        title: "Classical Dipole Emission",
        description: "A first-principles note on classical dipole radiation, written to connect electrodynamics intuition with the notation often used in quantum optics.",
        link: "papers/theclassicaldipoleradiation.pdf",
        image: "assets/paper-art/classical-dipole-enhanced.png",
        tags: ["optics", "quantum"],
        type: "Course note",
        year: "Electrodynamics",
        date: "2019-2020",
        imageAlt: "Classical dipole emission field pattern"
    },
    {
        title: "Propagation of Pulses in Waveplates",
        description: "A practical derivation of how optical pulses evolve in birefringent media, with attention to polarization, phase delay, and waveplate behavior.",
        link: "papers/pulsepropagationinwaveplates.pdf",
        image: "assets/paper-art/waveplates-enhanced.png",
        tags: ["optics"],
        type: "Course note",
        year: "Pulse propagation",
        date: "2020-2021",
        imageAlt: "Optical waveplates used for pulse propagation and polarization control"
    },
    {
        title: "BCS Theory: An ab initio Discussion",
        description: "A ground-up discussion of superconductivity, Cooper pairing, and the logic behind the Bardeen-Cooper-Schrieffer framework.",
        link: "papers/bcsfinale-1.pdf",
        image: "assets/paper-art/bcs-superconducting-magnet.png",
        tags: ["quantum"],
        type: "Course note",
        year: "Superconductivity",
        date: "2021-2022",
        imageAlt: "Realistic superconducting magnet levitation setup"
    },
    {
        title: "Y-Gate and Spintronics",
        description: "Notes on spin-based quantum logic and the physical ideas behind quantum gates in spintronic systems.",
        link: "papers/ygate.pdf",
        image: "assets/paper-art/y-gate-spintronics.svg",
        tags: ["quantum"],
        type: "Course note",
        year: "Spintronics",
        date: "2022-2023",
        imageAlt: "Y-gate and spintronics diagram"
    },
    {
        title: "Preview: High-Intensity Laser Book",
        description: "A preview of high-intensity laser physics, nonlinear response, and regimes where light drives matter far from the perturbative limit.",
        link: "papers/hil.pdf",
        image: "assets/paper-art/high-intensity-lasers-book-cover.jpg",
        tags: ["optics", "experimental"],
        type: "Course note",
        year: "Laser physics",
        date: "2023-2024",
        imageAlt: "High-intensity lasers book cover"
    },
    {
        title: "Gas Jet Characterization with Fringe Analysis",
        description: "An experimental note on gas-jet characterization using interference fringes and optical diagnostics.",
        link: "papers/gasjetcharacterization.pdf",
        image: "assets/paper-art/gas-jet-fringes-enhanced.png",
        tags: ["experimental", "optics"],
        type: "Course note",
        year: "Diagnostics",
        date: "2019-2020",
        imageAlt: "Gas jet density depletion measured with optical fringes"
    },
    {
        title: "On Semiclassical Light-Matter Interaction",
        description: "A note on the semiclassical picture, where classical electromagnetic fields are used to describe the response of quantum systems.",
        link: "papers/on-light-matter-quantum-interaction.pdf",
        image: "assets/paper-art/light-matter-quantum-enhanced.png",
        tags: ["quantum", "optics"],
        type: "Course note",
        year: "Interaction",
        date: "2021-2022",
        imageAlt: "Semiclassical light-matter interaction illustration"
    },
    {
        title: "The Conundrum of sqrt(-1) = i",
        description: "A careful note on imaginary units, square roots, and the small ambiguities that can hide inside complex-number notation.",
        link: "papers/i__imaginary_units.pdf",
        image: "assets/paper-art/imaginary-unit.svg",
        tags: ["math"],
        type: "Course note",
        year: "Complex numbers",
        date: "2020-2021",
        imageAlt: "Complex plane diagram for the imaginary unit"
    }
];

const fallbackLatestPaper = {
    label: "Featured Publication",
    title: "Self-compressed waveform-stable light transients enabling water-window attosecond spectroscopy",
    journal: "Nature Photonics",
    year: "2026",
    date: "Published online November 13, 2025",
    url: "https://www.nature.com/articles/s41566-025-01802-1",
    summary: "A recent paper on water-window attosecond spectroscopy using self-compressed, waveform-stable light transients.",
    source: "Google Scholar profile, verified against publisher metadata"
};

const coreAreas = [
    {
        title: "Attosecond science",
        kicker: "Electronic motion in real time",
        description: "Federico works on measurements where electronic motion is followed directly in time, using attosecond pulses and free-electron laser experiments.",
        highlight: "electronic motion followed directly in time",
        aside: "AI aside: even the agent's latency feels embarrassed by an attosecond."
    },
    {
        title: "Soft X-ray and EUV physics",
        kicker: "Seeing structure through short wavelengths",
        description: "His work uses high-harmonic generation, isolated attosecond pulses, and transient absorption to study electronic structure.",
        highlight: "electronic structure with soft X-rays",
        aside: "AI aside: finally, a wavelength short enough to inspect the agent's hidden layers."
    },
    {
        title: "Laser technology",
        kicker: "Making difficult experiments behave",
        description: "The experimental side includes few-femtosecond sources, beamline design, optical diagnostics, and stable ultrafast setups.",
        highlight: "stable ultrafast setups",
        aside: "AI aside: alignment is easier when the beam actually agrees to be aligned."
    },
    {
        title: "Light-matter interaction",
        kicker: "Where fields meet quantum response",
        description: "Federico studies how intense light fields drive atoms, molecules, and materials, from experimental signals to microscopic dynamics.",
        highlight: "from signals to microscopic dynamics",
        aside: "AI aside: a classical field and a quantum system walk into a Hamiltonian."
    }
];

document.addEventListener("DOMContentLoaded", () => {
    renderLatestPaper(fallbackLatestPaper);
    loadLatestPaper();
    setupAreaSlider();
    setupCatPopover();
    renderPapers("all");
    setupFilters();
    setupPublicationFilters();
    setupScrollEffects();
    setupNavigationState();
});

async function loadLatestPaper() {
    try {
        const response = await fetch("latest-paper.json", { cache: "no-store" });
        if (!response.ok) {
            return;
        }
        renderLatestPaper(await response.json());
    } catch (error) {
        // Static file previews can block fetch; the fallback keeps the page complete.
    }
}

function renderLatestPaper(paper) {
    const latestPaper = document.getElementById("latestPaper");
    if (!latestPaper || !paper) {
        return;
    }

    latestPaper.innerHTML = `
        <p class="eyebrow">${escapeHtml(paper.label || "Featured Publication")}</p>
        <h3>${escapeHtml(paper.title)}</h3>
        <div class="latest-paper-meta">
            <span>${escapeHtml(paper.journal)}</span>
            <span>${escapeHtml(paper.year)}</span>
        </div>
        <p>${escapeHtml(paper.summary)}</p>
        <a class="latest-paper-link" href="${escapeAttribute(paper.url)}" target="_blank" rel="noopener">Read the paper</a>
    `;
}

function renderPapers(filter) {
    const papersGrid = document.getElementById("papersGrid");
    const visiblePapers = filter === "all"
        ? papersData
        : papersData.filter((paper) => paper.tags.includes(filter));

    papersGrid.innerHTML = visiblePapers.map((paper) => `
        <article class="paper-card">
            <a class="paper-art-link" href="${paper.link}" target="_blank" rel="noopener" aria-label="Open ${paper.title}">
                <img class="paper-art" src="${paper.image}" alt="${escapeAttribute(paper.imageAlt || paper.title)}" loading="lazy" decoding="async">
            </a>
            <div class="paper-body">
                <div class="paper-meta">
                    <span>${paper.type}</span>
                    <span>${paper.date}</span>
                </div>
                <h3>${paper.title}</h3>
                <p>${paper.description}</p>
                <div class="paper-tags" aria-label="Topics">
                    ${paper.tags.map((tag) => `<span>${tag}</span>`).join("")}
                </div>
                <a class="paper-link" href="${paper.link}" target="_blank" rel="noopener">Read PDF</a>
            </div>
        </article>
    `).join("");
}

function escapeHtml(value = "") {
    return String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#039;"
    }[character]));
}

function escapeAttribute(value = "") {
    return escapeHtml(value).replace(/`/g, "&#096;");
}

function setupAreaSlider() {
    const slider = document.querySelector(".area-slider");
    const track = document.getElementById("areaTrack");
    const tabs = [...document.querySelectorAll(".area-tab")];
    const navButtons = [...document.querySelectorAll("[data-area-direction]")];
    const progressBar = document.querySelector(".area-progress-bar");
    const dotsContainer = document.querySelector(".area-dots");

    if (!slider || !track || tabs.length === 0 || coreAreas.length === 0) {
        return;
    }

    track.innerHTML = coreAreas.map((area, index) => `
        <article class="area-card" id="area-panel-${index}" data-area-slide="${index}" role="tabpanel" aria-labelledby="area-tab-${index}" aria-hidden="${index === 0 ? "false" : "true"}">
            <div class="area-card-topline">
                <span class="area-card-index">${String(index + 1).padStart(2, "0")} / ${String(coreAreas.length).padStart(2, "0")}</span>
                <span class="area-kicker">${escapeHtml(area.kicker)}</span>
            </div>
            <h3>${escapeHtml(area.title)}</h3>
            <p>${renderHighlightedDescription(area.description, area.highlight)}</p>
            <p class="area-ai-aside">${escapeHtml(area.aside)}</p>
        </article>
    `).join("");

    if (dotsContainer) {
        dotsContainer.innerHTML = coreAreas.map((area, index) => `
            <button type="button" class="area-dot${index === 0 ? " active" : ""}" data-area-index="${index}" aria-label="Show ${escapeAttribute(area.title)}"></button>
        `).join("");
    }

    const dots = [...document.querySelectorAll(".area-dot")];
    const slides = [...document.querySelectorAll("[data-area-slide]")];

    const renderArea = (index) => {
        const normalizedIndex = (index + coreAreas.length) % coreAreas.length;
        slider.dataset.active = String(normalizedIndex);
        track.style.transform = `translateX(-${normalizedIndex * 100}%)`;

        tabs.forEach((tab, tabIndex) => {
            const isActive = tabIndex === normalizedIndex;
            tab.classList.toggle("active", isActive);
            tab.tabIndex = isActive ? 0 : -1;
            tab.setAttribute("aria-selected", String(isActive));
        });

        dots.forEach((dot, dotIndex) => {
            dot.classList.toggle("active", dotIndex === normalizedIndex);
            dot.setAttribute("aria-pressed", String(dotIndex === normalizedIndex));
        });

        slides.forEach((slide, slideIndex) => {
            slide.setAttribute("aria-hidden", String(slideIndex !== normalizedIndex));
        });

        if (progressBar) {
            progressBar.style.width = `${((normalizedIndex + 1) / coreAreas.length) * 100}%`;
        }
    };

    const goNext = () => {
        const currentIndex = Number(slider.dataset.active || 0);
        if (currentIndex === coreAreas.length - 1) {
            showCatPopover(() => renderArea(0));
            return;
        }
        renderArea(currentIndex + 1);
    };

    const goPrevious = () => renderArea(Number(slider.dataset.active || 0) - 1);

    tabs.forEach((tab, index) => {
        tab.id = `area-tab-${index}`;
        tab.setAttribute("aria-controls", `area-panel-${index}`);
        tab.addEventListener("click", () => renderArea(Number(tab.dataset.areaIndex)));
        tab.addEventListener("keydown", (event) => {
            const targetIndex = {
                ArrowLeft: (index - 1 + tabs.length) % tabs.length,
                ArrowRight: (index + 1) % tabs.length,
                Home: 0,
                End: tabs.length - 1
            }[event.key];

            if (targetIndex !== undefined) {
                event.preventDefault();
                renderArea(targetIndex);
                tabs[targetIndex].focus();
            }
        });
    });

    navButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const direction = Number(button.dataset.areaDirection);
            if (direction > 0) {
                goNext();
                return;
            }
            goPrevious();
        });
    });

    dots.forEach((dot) => {
        dot.addEventListener("click", () => renderArea(Number(dot.dataset.areaIndex)));
    });

    window.areaSlider = {
        goTo: renderArea,
        next: goNext,
        previous: goPrevious
    };

    renderArea(0);
}

let catPopoverCallback = null;

function setupCatPopover() {
    const popover = document.getElementById("catPopover");
    if (!popover) {
        return;
    }

    const closeButtons = popover.querySelectorAll(".cat-close, .cat-collapse");
    closeButtons.forEach((button) => {
        button.addEventListener("click", () => popover.close());
    });

    popover.addEventListener("click", (event) => {
        if (event.target === popover) {
            popover.close();
        }
    });

    popover.addEventListener("close", () => {
        const callback = catPopoverCallback;
        catPopoverCallback = null;
        callback?.();
    });
}

function showCatPopover(afterClose) {
    const popover = document.getElementById("catPopover");
    if (!popover) {
        if (typeof afterClose === "function") {
            afterClose();
        }
        return;
    }

    catPopoverCallback = typeof afterClose === "function" ? afterClose : null;
    const image = popover.querySelector("img[data-src]");
    if (image && !image.hasAttribute("src")) {
        image.src = image.dataset.src;
    }
    popover.showModal();
}

function renderHighlightedDescription(description, highlight) {
    const safeDescription = escapeHtml(description);
    const safeHighlight = escapeHtml(highlight);

    if (!highlight || !safeDescription.includes(safeHighlight)) {
        return safeDescription;
    }

    return safeDescription.replace(safeHighlight, `<strong>${safeHighlight}</strong>`);
}

function setupFilters() {
    const buttons = document.querySelectorAll(".filter-button");

    buttons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.classList.contains("active")));
        button.addEventListener("click", () => {
            buttons.forEach((item) => {
                item.classList.toggle("active", item === button);
                item.setAttribute("aria-pressed", String(item === button));
            });
            renderPapers(button.dataset.filter);
        });
    });
}

function setupPublicationFilters() {
    const controls = document.getElementById("publication-controls");
    const topic = document.getElementById("publication-topic");
    const year = document.getElementById("publication-year");
    const status = document.getElementById("publication-status");
    const entries = [...document.querySelectorAll("#publication-list > li")];

    const filterPublications = () => {
        let visible = 0;
        entries.forEach((entry) => {
            const matchesTopic = !topic.value || entry.dataset.topics.split(" ").includes(topic.value);
            const matchesYear = !year.value || entry.dataset.year === year.value;
            entry.hidden = !(matchesTopic && matchesYear);
            visible += Number(!entry.hidden);
        });
        status.textContent = visible
            ? `${visible} of ${entries.length} papers`
            : "No papers match these filters.";
    };

    filterPublications();
    controls.hidden = false;
    controls.addEventListener("change", filterPublications);
}

function setupScrollEffects() {
    const toggle = document.getElementById("scroll-effects-toggle");
    const opening = document.querySelector(".opening");
    const about = document.getElementById("about");
    const header = document.querySelector(".site-header");
    const root = document.documentElement;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const storageKey = "federico-vismarra-scroll-effects";
    let choice = null;
    let enabled = false;
    let frame = 0;
    let apertureFrame = -1;

    try {
        const saved = sessionStorage.getItem(storageKey);
        if (saved === "on" || saved === "off") {
            choice = saved;
        }
    } catch {
        // The control also works when browser storage is unavailable.
    }

    const clamp = (value) => Math.min(1, Math.max(0, value));

    const draw = () => {
        frame = 0;
        if (!enabled) {
            return;
        }

        const openingTop = opening.getBoundingClientRect().top;
        const paperTop = about.getBoundingClientRect().top;
        const viewHeight = window.innerHeight;
        const openingTravel = Math.max(1, paperTop - openingTop - viewHeight * 0.48);
        const camera = clamp((header.offsetHeight - openingTop) / openingTravel);
        const paper = clamp((viewHeight - paperTop) / (viewHeight * 0.58));
        const scrollable = Math.max(1, root.scrollHeight - root.clientHeight);
        const reading = clamp(window.scrollY / scrollable);
        const nextApertureFrame = Math.round(41 * clamp((camera - 0.04) / 0.72));

        if (nextApertureFrame !== apertureFrame) {
            apertureFrame = nextApertureFrame;
            // The Blender render is a seven-column, six-row frame sheet.
            opening.style.setProperty("--aperture-column", String(apertureFrame % 7));
            opening.style.setProperty("--aperture-row", String(Math.floor(apertureFrame / 7)));
        }

        opening.style.setProperty("--opening-progress", String(camera * (1.18 - 0.18 * camera)));
        opening.style.setProperty("--paper-progress", String(paper));
        root.style.setProperty("--reading-progress", String(reading));
    };

    const scheduleDraw = () => {
        if (enabled && !frame) {
            frame = requestAnimationFrame(draw);
        }
    };

    const applyPreference = () => {
        enabled = choice === null ? !preference.matches : choice === "on";
        root.dataset.scrollEffects = enabled ? "on" : "off";
        toggle.textContent = enabled ? "Pause motion" : "Enable motion";
        scheduleDraw();
    };

    toggle.addEventListener("click", () => {
        choice = enabled ? "off" : "on";
        try {
            sessionStorage.setItem(storageKey, choice);
        } catch {
            // Keep the choice until this page is closed when storage is unavailable.
        }
        applyPreference();
    });

    preference.addEventListener("change", applyPreference);
    window.addEventListener("scroll", scheduleDraw, { passive: true });
    window.addEventListener("resize", scheduleDraw);
    window.addEventListener("pageshow", scheduleDraw);
    applyPreference();
    toggle.hidden = false;
}

function setupNavigationState() {
    const links = document.querySelectorAll(".site-nav a");
    const header = document.querySelector(".site-header");
    const sections = [...document.querySelectorAll("main section[id]")]
        .filter((section) => section.id === "home" || [...links].some((link) => link.hash === `#${section.id}`));

    const updateActiveLink = () => {
        const activeSection = sections
            .filter((section) => section.getBoundingClientRect().top <= header.offsetHeight + 65)
            .pop();

        links.forEach((link) => {
            const isActive = activeSection && link.getAttribute("href") === `#${activeSection.id}`;
            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    };

    updateActiveLink();
    window.addEventListener("scroll", updateActiveLink, { passive: true });
    window.addEventListener("resize", updateActiveLink);
}
