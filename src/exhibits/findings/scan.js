// Show a passage in page coordinates. The link opens the complete scan.
export function scan(file, width, height, viewBox, label, highlight = "") {
  const src = "/media/findings/" + file;
  return `<a class="finding-scan" href="${src}" aria-label="View full page of ${label}">
    <svg viewBox="${viewBox}" aria-hidden="true">
      <image href="${src}" width="${width}" height="${height}"/>
      ${highlight ? `<path d="${highlight}" fill="#ffd663" opacity=".48" style="mix-blend-mode:multiply"/>` : ""}
    </svg>
  </a>`;
}
