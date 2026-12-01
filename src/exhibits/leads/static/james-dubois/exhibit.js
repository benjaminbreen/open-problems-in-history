// Interactive controls for the James–Du Bois lead exhibit:
// 1. Spring 1889 manuscript comparator tabs
// 2. Primary-source dossier direction filter
// 3. Click-to-enlarge full-scan lightbox

const root = document.querySelector(".jd-lead");
if (root) {
  // 1. Comparator tabs
  const tabs = Array.from(root.querySelectorAll(".jd-tab-btn"));
  const panels = Array.from(root.querySelectorAll(".jd-comp-panel"));
  for (const tab of tabs) {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      for (const btn of tabs) {
        const active = btn.dataset.tab === target;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      }
      for (const panel of panels) {
        const active = panel.id === `panel-${target}`;
        panel.classList.toggle("is-active", active);
        panel.hidden = !active;
      }
    });
  }

  // 2. Dossier direction filters
  const filterBtns = Array.from(root.querySelectorAll(".jd-filter-btn"));
  const entries = Array.from(root.querySelectorAll(".jd-entry"));
  for (const btn of filterBtns) {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      for (const b of filterBtns) {
        const active = b.dataset.filter === filter;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      }
      let firstVisible = null;
      for (const entry of entries) {
        const show = filter === "all" || entry.dataset.direction === filter;
        entry.hidden = !show;
        if (show && !firstVisible) firstVisible = entry;
      }
      if (filter !== "all" && firstVisible) {
        firstVisible.open = true;
      }
    });
  }

  // 3. Full-scan lightbox
  const dialog = document.getElementById("jd-lightbox");
  const dialogImg = document.getElementById("jd-lightbox-img");
  const dialogCap = document.getElementById("jd-lightbox-caption");
  const closeBtn = dialog?.querySelector(".jd-lightbox-close");

  if (dialog && dialogImg && dialogCap && typeof dialog.showModal === "function") {
    for (const link of root.querySelectorAll("a.jd-scan-link")) {
      link.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        const href = link.getAttribute("href");
        const img = link.querySelector("img");
        dialogImg.src = href;
        dialogImg.alt = img?.alt || "";
        dialogCap.textContent = link.dataset.caption || img?.alt || "";
        dialog.showModal();
      });
    }
    closeBtn?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }
}
