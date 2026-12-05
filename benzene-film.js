// Twelve original Blender frames per WebP sheet. Keep the current sheet and its nearest neighbour.
function setupBenzeneFilm(film) {
    const canvas = film.querySelector(".film-sequence");
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return () => {};

    const columns = 3;
    const framesPerSheet = 12;
    const sheetCount = 6;
    const totalFrames = framesPerSheet * sheetCount;
    const sheets = new Map();
    let frame = 0;
    let painted = -1;
    let nearby = false;

    function paint() {
        const active = sheets.get(Math.floor(frame / framesPerSheet));
        if (!active?.ready || frame === painted) return;
        const tile = frame % framesPerSheet;
        const x = (tile % columns) * canvas.width;
        const y = Math.floor(tile / columns) * canvas.height;
        context.drawImage(active.image, x, y, canvas.width, canvas.height, 0, 0, canvas.width, canvas.height);
        canvas.hidden = false;
        painted = frame;
    }

    function requestSheet(index) {
        if (index < 0 || index >= sheetCount || sheets.has(index)) return;
        const image = new Image();
        const sheet = { image, ready: false };
        sheets.set(index, sheet);
        image.decoding = "async";
        image.src = new URL(`assets/benzene-pass-${index + 1}.webp`, document.baseURI).href;
        image.decode().then(() => {
            if (sheets.get(index) !== sheet) return;
            sheet.ready = true;
            paint();
        }).catch(() => {
            // A failed request leaves the poster or last good frame visible and can retry on re-entry.
        });
    }

    function release(index) {
        const sheet = sheets.get(index);
        if (!sheet.ready) sheet.image.removeAttribute("src");
        sheets.delete(index);
    }

    function update() {
        if (!nearby) return;
        const index = Math.floor(frame / framesPerSheet);
        const tile = frame % framesPerSheet;
        const neighbour = tile < framesPerSheet / 2 ? index - 1 : index + 1;
        for (const key of sheets.keys()) {
            if (key !== index && key !== neighbour) release(key);
        }
        requestSheet(index);
        requestSheet(neighbour);
        paint();
    }

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(([entry]) => {
            nearby = entry.isIntersecting;
            if (nearby) {
                update();
            } else {
                for (const index of sheets.keys()) release(index);
            }
        }, { rootMargin: "90% 0px" });
        observer.observe(film);
    } else {
        nearby = true;
        update();
    }

    return (progress) => {
        const next = Math.round(Math.max(0, Math.min(1, progress)) * (totalFrames - 1));
        if (next === frame) return;
        frame = next;
        update();
    };
}
