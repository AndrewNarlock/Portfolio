// Screenshot carousel (artifact pages) ------------------------------------------
// The track is a native horizontally-scrolling list (CSS scroll-snap), so it works
// with touch, trackpads and the keyboard even without JavaScript. This script wires
// up the previous / next buttons, shows "1–3 of 7" and announces moves to screen
// readers. It handles every .shots block on the page.

(function () {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    document.querySelectorAll('.shots').forEach((root) => {
        const track = root.querySelector('.shots-track');
        const prev = root.querySelector('.shots-btn.prev');
        const next = root.querySelector('.shots-btn.next');
        const count = root.querySelector('.shots-count');
        const status = root.querySelector('.shots-status');
        if (!track || !prev || !next) return;

        const slides = Array.from(track.querySelectorAll('.shot'));

        // Distance to move: one slide plus the gap between slides.
        const step = () => (slides.length < 2
            ? track.clientWidth
            : slides[1].offsetLeft - slides[0].offsetLeft);

        const move = (direction) => {
            track.scrollBy({
                left: direction * step(),
                behavior: reduceMotion.matches ? 'auto' : 'smooth',
            });
        };

        // First and last slide that are fully in view, counting from 1.
        const visibleRange = () => {
            const view = track.getBoundingClientRect();
            const shown = slides
                .map((slide, i) => ({ i, r: slide.getBoundingClientRect() }))
                .filter(({ r }) => r.left >= view.left - 2 && r.right <= view.right + 2)
                .map(({ i }) => i + 1);
            return shown.length ? [shown[0], shown[shown.length - 1]] : null;
        };

        let moved = false;
        let lastText = '';
        const update = () => {
            const max = track.scrollWidth - track.clientWidth;
            prev.disabled = track.scrollLeft <= 2;
            next.disabled = track.scrollLeft >= max - 2;

            const range = visibleRange();
            if (!range) return;
            const text = range[0] === range[1]
                ? `${range[0]} of ${slides.length}`
                : `${range[0]}–${range[1]} of ${slides.length}`;
            if (count) count.textContent = text;
            // Announce only after the visitor moves the carousel, not on page load.
            if (status && moved && text !== lastText) {
                status.textContent = `Showing screenshots ${text.replace('–', ' to ')}`;
            }
            lastText = text;
        };

        prev.addEventListener('click', () => { moved = true; move(-1); });
        next.addEventListener('click', () => { moved = true; move(1); });

        let frame = 0;
        track.addEventListener('scroll', () => {
            moved = true;
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(update);
        }, { passive: true });
        window.addEventListener('resize', update);
        window.addEventListener('load', update);
        update();
    });
})();
