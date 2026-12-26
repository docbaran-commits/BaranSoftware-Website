# Baran Software Website

Production marketing, support, and privacy site for **Baran Software** — clinical calculation applications for cardiovascular medicine.

- **Domain:** [baransoftware.app](https://baransoftware.app)
- **Hosting:** Cloudflare Pages
- **Repository:** [docbaran-commits/BaranSoftware-Website](https://github.com/docbaran-commits/BaranSoftware-Website)

## Taglines

- Intelligent tools for cardiovascular medicine.
- Designed for clinicians. Built around clinical workflows.

## Site map

| Path | Purpose |
| --- | --- |
| `/` | Company home |
| `/apps/donorman/` | DonorMan marketing & App Store–aligned details |
| `/apps/hemoman/` | HemoMan |
| `/apps/referman/` | ReferMan |
| `/support/` | App Store Support URL destination |
| `/privacy/` | Privacy hub |
| `/privacy/donorman/` | DonorMan privacy policy (from `donorman/app-store/PRIVACY.md`) |
| `/privacy/hemoman/` | HemoMan privacy policy, draft for attorney review |
| `/privacy/referman/` | ReferMan privacy policy (from `ReferMan/docs/privacy-policy.md`), draft for attorney review |

Architecture is static HTML so additional `/apps/<name>/` product pages can be added without a framework rewrite.

## Local preview

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173/`.

## Cloudflare Pages

- **Framework preset:** None
- **Build command:** *(empty)*
- **Output directory:** `/` (repo root)
- Attach custom domain `baransoftware.app` in Cloudflare after DNS is delegated from Porkbun.

## Source of truth

Content was assembled from:

- `docbaran-commits/donorman` (App Store listing, privacy, screenshots, icons, formulas references)
- `docbaran-commits/HemoMan` (README + source behavior for upcoming product notes)

See **`PRELAUNCH.md`** for unavailable facts (public App Store URL, org enrollment fields, support email, privacy manifests, etc.).

Screenshots in `assets/*/screens` show the real apps with made-up patients. Browsers keep `/assets` for a week and `/css` and `/js` for a day, so give a changed picture a new name and raise the `?v=` number in the pages.

## License / copyright

Application copyright in DonorMan materials: © 2026 David Baran (adjust when organization branding is finalized).
