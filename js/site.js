(() => {
  const path = window.location.pathname.replace(/\/$/, "") || "/"
  const depth = path === "/" ? 0 : path.split("/").filter(Boolean).length
  const root = depth === 0 ? "." : "../".repeat(depth).replace(/\/$/, "") || "."

  const links = [
    { href: `${root}/apps/donorman/`, label: "DonorMan", match: "/apps/donorman" },
    { href: `${root}/apps/hemoman/`, label: "HemoMan", match: "/apps/hemoman" },
    { href: `${root}/apps/referman/`, label: "ReferMan", match: "/apps/referman" },
    { href: `${root}/support/`, label: "Support", match: "/support" },
    { href: `${root}/privacy/`, label: "Privacy", match: "/privacy" },
  ]

  function isCurrent(match) {
    if (match === "/privacy") return path === "/privacy" || path.startsWith("/privacy/")
    return path === match || path.startsWith(match + "/")
  }

  const header = document.querySelector("[data-site-header]")
  if (header) {
    header.innerHTML = `
      <div class="wrap nav">
        <a class="brand" href="${root}/">
          <span class="brand-mark" aria-hidden="true">BS</span>
          <span>Baran Software</span>
        </a>
        <nav aria-label="Primary">
          <ul class="nav-links">
            ${links
              .map(
                (l) =>
                  `<li><a href="${l.href}" ${isCurrent(l.match) ? 'aria-current="page"' : ""}>${l.label}</a></li>`
              )
              .join("")}
          </ul>
        </nav>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="Open menu">
          <span></span>
        </button>
      </div>
      <div class="wrap mobile-panel" id="mobile-nav" hidden>
        ${links.map((l) => `<a href="${l.href}">${l.label}</a>`).join("")}
      </div>
    `

    const toggle = header.querySelector(".menu-toggle")
    const panel = header.querySelector(".mobile-panel")
    const setOpen = (open) => {
      panel.classList.toggle("open", open)
      panel.hidden = !open
      toggle.setAttribute("aria-expanded", String(open))
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu")
    }
    toggle?.addEventListener("click", () => setOpen(!panel.classList.contains("open")))
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && panel.classList.contains("open")) setOpen(false)
    })
  }

  const footer = document.querySelector("[data-site-footer]")
  if (footer) {
    footer.innerHTML = `
      <div class="wrap footer-grid">
        <div>
          <a class="brand" href="${root}/">
            <span class="brand-mark" aria-hidden="true">BS</span>
            <span>Baran Software</span>
          </a>
          <p style="margin:0.85rem 0 0;color:var(--muted);max-width:22rem">
            Intelligent tools for cardiovascular medicine.
          </p>
        </div>
        <div>
          <h2>Applications</h2>
          <ul>
            <li><a href="${root}/apps/donorman/">DonorMan</a></li>
            <li><a href="${root}/apps/hemoman/">HemoMan</a></li>
            <li><a href="${root}/apps/referman/">ReferMan</a></li>
          </ul>
        </div>
        <div>
          <h2>Company</h2>
          <ul>
            <li><a href="${root}/support/">Support</a></li>
            <li><a href="${root}/privacy/">Privacy</a></li>
            <li><a href="${root}/privacy/donorman/">DonorMan privacy policy</a></li>
            <li><a href="${root}/privacy/hemoman/">HemoMan privacy policy</a></li>
            <li><a href="${root}/privacy/referman/">ReferMan privacy policy</a></li>
          </ul>
        </div>
      </div>
      <div class="wrap footer-copy">
        <p>© ${new Date().getFullYear()} Baran Software. Designed for clinicians. Built around clinical workflows.</p>
        <p style="margin:0.4rem 0 0">Clinical calculation aids are not substitutes for clinical judgment or institutional protocols.</p>
      </div>
    `
  }

  if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible")
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el))
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"))
  }
})()
