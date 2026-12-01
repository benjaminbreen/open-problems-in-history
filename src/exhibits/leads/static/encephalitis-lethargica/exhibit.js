// Lightbox zoom for primary-source 1920 Derby scans + expand/collapse all technical drawers
const lightbox = document.getElementById("el-lightbox");
const lbImg = document.getElementById("el-lightbox-img");
const lbCap = document.getElementById("el-lightbox-caption");
const lbClose = lightbox?.querySelector(".el-lightbox-close");

if (lightbox && lbImg && lbCap) {
  document.querySelectorAll(".el-scan-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      lbImg.src = link.getAttribute("href") || "";
      lbImg.alt = link.querySelector("img")?.alt || "";
      lbCap.textContent = link.dataset.caption || "";
      lightbox.showModal();
    });
  });

  lbClose?.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });
}

const toggleBtn = document.getElementById("el-toggle-all");
if (toggleBtn) {
  const drawers = Array.from(document.querySelectorAll("details.el-deep"));
  toggleBtn.addEventListener("click", () => {
    const allOpen = drawers.every((d) => d.open);
    drawers.forEach((d) => {
      d.open = !allOpen;
    });
    toggleBtn.setAttribute("aria-pressed", String(!allOpen));
    toggleBtn.textContent = allOpen ? "Expand all technical notes" : "Collapse all technical notes";
  });
}
