document.querySelector("#current-year").textContent = new Date().getFullYear();

function sizePaperPreviews() {
  const publications = document.querySelector("#publications");
  if (!publications) return;

  const details = [...publications.querySelectorAll(".paper-details")];
  if (!details.length) return;

  let previousHeight = 0;
  const update = () => {
    // Measure in CSS pixels so the desktop zoom scales both columns equally.
    const height = Math.ceil(Math.max(...details.map((item) => parseFloat(getComputedStyle(item).height))));
    if (height === previousHeight) return;
    publications.style.setProperty("--paper-preview-min-height", `${height}px`);
    previousHeight = height;
  };

  update();
  const observer = new ResizeObserver(update);
  details.forEach((item) => observer.observe(item));
}

sizePaperPreviews();

const publicHomepageHost = "mengxiao-tian.github.io";
const publicVisitorBadge =
  `https://hits.sh/${publicHomepageHost}.svg?view=total&label=Visitors&labelColor=40564b&color=296049`;

async function showVisitorCount() {
  if (!["http:", "https:"].includes(window.location.protocol)) return;

  const counter = document.querySelector("#visitor-count");
  if (!counter) return;

  if (window.location.hostname === publicHomepageHost) {
    const badge = new Image();
    badge.alt = "Visitors (total page views)";
    badge.title = "Total page views; repeat visits may count";
    badge.referrerPolicy = "no-referrer";
    badge.addEventListener("load", () => counter.replaceChildren(badge), { once: true });
    badge.src = publicVisitorBadge;
    return;
  }

  try {
    const reply = await fetch("/api/visitors", { method: "POST", cache: "no-store" });
    if (!reply.ok) return;

    const { count } = await reply.json();
    if (Number.isSafeInteger(count) && count > 0) {
      counter.textContent = `Visitors: ${count.toLocaleString("en")}`;
    }
  } catch {
    // Keep the placeholder if the visitor count is unavailable.
  }
}

showVisitorCount();
