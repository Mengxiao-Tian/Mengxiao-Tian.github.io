document.querySelector("#current-year").textContent = new Date().getFullYear();

async function showVisitorCount() {
  if (!["http:", "https:"].includes(window.location.protocol)) return;

  try {
    const reply = await fetch("/api/visitors", { method: "POST", cache: "no-store" });
    if (!reply.ok) return;

    const { count } = await reply.json();
    if (Number.isSafeInteger(count) && count > 0) {
      document.querySelector("#visitor-count").textContent = count.toLocaleString("en");
    }
  } catch {
    // Keep the placeholder if the visitor count is unavailable.
  }
}

showVisitorCount();
