// Gallery posts, newest first. To update: add a line at the top, remove one at the bottom.
// id   = the code after /p/ in the Instagram post URL
// date = YYYY-MM-DD
// title = short label shown under the embed (optional; date alone is shown if omitted)
const POSTS = [
    { id: "DeLzx5ygZfS", date: "2026-10-07", title: "A little dancing rabbit" },
    { id: "DdO1xNpAc8E", date: "2026-09-13", title: "Rainbow milestone set" },
    { id: "DdGFPbtk6xp", date: "2026-09-09", title: "Red & yellow keepsakes" },
    { id: "DcNPnWEEVDG", date: "2026-08-18", title: "Soft Morandi tones" },
    { id: "DbsHglskZak", date: "2026-08-05", title: "Mickey milestone cookies" },
    { id: "DbhutaKkbLO", date: "2026-08-01", title: "Toy Story set" },
    { id: "DbM_mWLkdhT", date: "2026-07-24", title: "Ocean birthday cookies" },
    { id: "DbFMRDyEWdo", date: "2026-07-21", title: "Pink zodiac keepsakes" },
    { id: "Da2GgsokRn-", date: "2026-07-16", title: "Little pony set" }
];

const INSTAGRAM_BASE = "https://www.instagram.com/p/";

document.addEventListener("DOMContentLoaded", () => {
    renderGallery();
    setupSmoothScroll();
    setupRevealAnimation();
});

function renderGallery() {
    const grid = document.getElementById("work-grid");
    if (!grid) {
        return;
    }

    const fragment = document.createDocumentFragment();

    POSTS.forEach((post) => {
        if (!/^[A-Za-z0-9_-]+$/.test(post.id)) {
            return;
        }

        const postUrl = `${INSTAGRAM_BASE}${post.id}/`;
        const dateLabel = formatDate(post.date);

        const item = document.createElement("article");
        item.className = "work-item";

        const frame = document.createElement("div");
        frame.className = "post-frame";

        const iframe = document.createElement("iframe");
        iframe.src = `${postUrl}embed/`;
        iframe.title = post.title ? `Instagram post: ${post.title}, ${dateLabel}` : `Instagram post, ${dateLabel}`;
        iframe.loading = "lazy";
        iframe.referrerPolicy = "strict-origin-when-cross-origin";
        frame.appendChild(iframe);

        const caption = document.createElement("div");
        caption.className = "work-caption";

        const time = document.createElement("time");
        time.className = "work-date";
        time.dateTime = post.date;
        time.textContent = dateLabel;
        caption.appendChild(time);

        if (post.title) {
            const heading = document.createElement("h3");
            heading.textContent = post.title;
            caption.appendChild(heading);
        }

        const link = document.createElement("a");
        link.href = postUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View original post";
        caption.appendChild(link);

        item.appendChild(frame);
        item.appendChild(caption);
        fragment.appendChild(item);
    });

    grid.appendChild(fragment);
}

function formatDate(isoDate) {
    const [year, month, day] = isoDate.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

function setupSmoothScroll() {
    const links = document.querySelectorAll("a[href^='#']");

    links.forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");
            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);
            if (!target) {
                return;
            }

            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    });
}

function setupRevealAnimation() {
    const revealTargets = document.querySelectorAll(".work-item, .about-copy, .offering-copy, .review-note");

    revealTargets.forEach((item) => item.classList.add("reveal"));

    if (!("IntersectionObserver" in window)) {
        revealTargets.forEach((item) => item.classList.add("on"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("on");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealTargets.forEach((item) => observer.observe(item));
}
