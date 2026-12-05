function setupEditorialRows() {
    const publicationList = document.getElementById("publication-list");
    const awardList = document.querySelector("#awards .academic-list");
    const header = document.querySelector(".site-header");
    const rows = [...publicationList.children, ...awardList.children];
    const awardRows = [...awardList.children];
    const lastProgress = new WeakMap();
    let lastHeaderHeight = -1;

    // Read the stationary row, then move its contents. Reading the animated
    // type itself makes the next measurement depend on the previous frame.
    function update(viewportHeight = window.innerHeight) {
        const headerHeight = Math.ceil(header.getBoundingClientRect().height);
        const availableHeight = Math.max(1, viewportHeight - headerHeight);
        const bounds = rows.map((row) => row.hidden ? null : row.getBoundingClientRect());
        const cardFits = bounds.slice(-awardRows.length).every((rect) =>
            rect.height + 72 < availableHeight);

        if (headerHeight !== lastHeaderHeight) {
            awardList.style.setProperty("--award-dock", (headerHeight + 16) + "px");
            lastHeaderHeight = headerHeight;
        }
        awardList.classList.toggle("award-stack", cardFits);

        rows.forEach((row, index) => {
            if (!bounds[index]) return;
            const position = (viewportHeight - bounds[index].top) / (availableHeight * 0.37);
            const t = Math.max(0, Math.min(1, position));
            const progress = (t * t * (3 - 2 * t)).toFixed(3);
            if (progress === lastProgress.get(row)) return;
            row.style.setProperty("--row-arrival", progress);
            lastProgress.set(row, progress);
        });
    }

    document.getElementById("publication-controls").addEventListener("change", () =>
        requestAnimationFrame(() => update()));
    return update;
}
