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

document.addEventListener("DOMContentLoaded", () => {
    renderLatestPaper(fallbackLatestPaper);
    loadLatestPaper();
    setupCatPopover();
    renderPapers("all");
    setupFilters();
    setupPublicationFilters();
    setupScrollStory();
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

    const trigger = document.querySelector(".observe-cat");
    trigger.hidden = false;
    trigger.addEventListener("click", () => {
        const image = popover.querySelector("img[data-src]");
        if (!image.hasAttribute("src")) image.src = image.dataset.src;
        popover.showModal();
    });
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

function setupScrollStory() {
    const header = document.querySelector(".site-header");
    const sequence = document.querySelector(".opening-sequence");
    const portraitScene = sequence.querySelector(".hero");
    const researchScene = sequence.querySelector(".research-feature");
    const heroInner = portraitScene.querySelector(".hero-inner");
    const researchInner = researchScene.querySelector(".research-feature-inner");
    const stage = sequence.querySelector(".opening-stage");
    const anchor = sequence.querySelector(".research-mark");
    const film = researchScene.querySelector(".research-film");
    const drawFilm = typeof setupBenzeneFilm === "function" ? setupBenzeneFilm(film) : () => {};
    const updateRows = typeof setupEditorialRows === "function" ? setupEditorialRows() : () => {};
    const timeline = document.querySelector(".timeline");
    const axis = timeline.querySelector(".timeline-axis");
    const milestones = [...timeline.querySelectorAll(".timeline-item")];
    const chapters = [...document.querySelectorAll(".story-chapter")];
    const nav = [...document.querySelectorAll(".site-nav a[href^='#']")];
    const selectors = ".research-index article, .timeline-item, .notes-section .paper-card";
    const paperGrid = document.getElementById("papersGrid");
    let entries = [...document.querySelectorAll(selectors)];
    let scheduled = 0;
    let runway = 1;
    let pinned = false;
    let openingPhase = 0;
    const clamp = (n) => Math.max(0, Math.min(1, n));
    const smooth = (t) => t * t * (3 - 2 * t);
    const portion = (value, start, end) => clamp((value - start) / (end - start));

    // The rolling date/place are a visual index of the same five accessible cards.
    const roll = document.createElement("div");
    roll.className = "career-roll";
    roll.setAttribute("aria-hidden", "true");
    for (const [selector, name] of [[".timeline-year", "year"], [".timeline-flag", "place"]]) {
        const reel = document.createElement("span");
        const strip = document.createElement("span");
        reel.className = "career-reel " + name;
        for (const item of milestones) {
            const label = document.createElement("b");
            label.textContent = item.querySelector(selector).textContent;
            strip.append(label);
        }
        reel.append(strip);
        roll.append(reel);
    }
    const career = document.getElementById("timeline");
    career.querySelector(".section-heading").append(roll);
    const dock = document.createElement("div");
    dock.className = "career-mobile-dock";
    dock.append(roll.cloneNode(true));
    career.querySelector(".chapter-body").prepend(dock);

    function render() {
        scheduled = 0;
        const headerHeight = header.offsetHeight;
        const viewport = window.innerHeight;
        const available = Math.max(1, viewport - headerHeight);
        const trackTop = sequence.getBoundingClientRect().top;
        const filmRect = film.getBoundingClientRect();
        const readingLine = headerHeight + available * .56;
        const chapterTops = chapters.map((section) => section.getBoundingClientRect().top);
        const entryTops = entries.map((item) => item.getBoundingClientRect().top);
        const markerTops = milestones.map((item) => item.getBoundingClientRect().top + 24);
        const axisRect = axis.getBoundingClientRect();
        const scrollRange = Math.max(1, document.documentElement.scrollHeight - viewport);
        openingPhase = pinned ? clamp((headerHeight - trackTop) / runway) : 0;
        const turn = smooth(portion(openingPhase, 0, .47));
        const set = (el, name, value) => {
            if (el.style.getPropertyValue(name) !== value) el.style.setProperty(name, value);
        };
        set(header, "--page-read", clamp(window.scrollY / scrollRange).toFixed(4));
        set(sequence, "--turn", turn.toFixed(4));
        if (pinned) {
            // Three edges of one printed spread arrive at slightly different offsets.
            for (const [key, start, end] of [["a", .075, .465], ["b", .035, .425], ["c", 0, .38]]) {
                set(stage, "--cut-" + key, ((1 - smooth(portion(openingPhase, start, end))) * 100).toFixed(2) + "%");
            }
        }
        researchScene.inert = pinned && openingPhase < .405;
        portraitScene.inert = pinned && openingPhase >= .405;
        const filmCentre = (filmRect.top + filmRect.height / 2 - headerHeight) / available;
        drawFilm(pinned ? portion(openingPhase, .46, .96) : clamp((.87 - filmCentre) / .56));
        chapters.forEach((section, i) => {
            set(section, "--chapter-arrival", portion(viewport - chapterTops[i], 0, .54 * available).toFixed(3));
        });
        entries.forEach((el, i) => {
            set(el, "--entry", smooth(portion(viewport - entryTops[i], 0, available * .39)).toFixed(3));
        });
        const stop = markerTops.slice(1).reduce((sum, y) =>
            sum + smooth(portion(readingLine - y, -available * .14, available * .10)), 0);
        set(career, "--career-stop", stop.toFixed(4));
        set(timeline, "--career-travel", clamp((readingLine - axisRect.top) / Math.max(1, axisRect.height)).toFixed(4));
        milestones.forEach((item, i) => item.classList.toggle("is-current-milestone", i === Math.round(stop)));

        let active = (pinned ? openingPhase > .405 : researchScene.getBoundingClientRect().top <= readingLine)
            ? "#research" : "#home";
        chapters.forEach((section, i) => {
            if (chapterTops[i] < headerHeight + available * .23 && section.id !== "publications") active = "#" + section.id;
        });
        nav.forEach((link) => {
            if (link.hash === active) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
        });
        updateRows(viewport);
    }

    function schedule() {
        if (!scheduled) scheduled = requestAnimationFrame(render);
    }
    function measure() {
        document.documentElement.style.setProperty("--mast-height", header.offsetHeight + "px");
        const available = Math.max(1, Math.min(window.innerHeight - header.offsetHeight, anchor.offsetHeight));
        // Content can grow taller than the screen with large type, zoom or landscape.
        // Use the natural stacked layout in that case so every link stays reachable.
        const tallest = Math.max(heroInner.offsetHeight, researchInner.offsetHeight);
        pinned = available >= tallest + 4 && available >= 355;
        runway = Math.round(available * 1.55);
        sequence.style.setProperty("--runway", runway + "px");
        sequence.toggleAttribute("data-pinned", pinned);
        if (pinned) {
            researchScene.removeAttribute("id");
            anchor.id = "research";
        } else {
            anchor.removeAttribute("id");
            researchScene.id = "research";
        }
        schedule();
    }

    const sizeObserver = new ResizeObserver(measure);
    [header, heroInner, researchInner].forEach((el) => sizeObserver.observe(el));
    new ResizeObserver(schedule).observe(document.querySelector("main"));
    new MutationObserver(() => {
        entries = [...document.querySelectorAll(selectors)];
        schedule();
    }).observe(paperGrid, { childList: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("pageshow", measure);
    document.addEventListener("toggle", schedule, true);
    document.addEventListener("change", schedule);
    measure();
    // Browsers resolve a fragment at different points during initial layout and font loading.
    const initialResearch = location.hash === "#research" && !window.scrollY;
    function alignFragment() {
        if (location.hash === "#research") document.getElementById("research").scrollIntoView({ behavior: "instant" });
    }
    if (location.hash === "#research") alignFragment();
    // Move keyboard focus into the new spread after native fragment navigation.
    document.querySelectorAll('a[href="#research"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            requestAnimationFrame(() => {
                render();
                if (!researchScene.inert) document.getElementById("research-title").focus({ preventScroll: true });
            });
        });
    });
    document.fonts?.ready.then(() => {
        measure();
        if (initialResearch && location.hash === "#research" && openingPhase < .45) alignFragment();
    });
    render();
}

