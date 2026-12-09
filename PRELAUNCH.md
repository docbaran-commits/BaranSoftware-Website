# Pre-launch checklist — Baran Software website

Facts verified from DonorMan / HemoMan source materials appear on the site. Items below were **unavailable or incomplete** during investigation and must be filled before treating the site as final for Apple organization enrollment or App Store submission.

## Domain & hosting

- [ ] Point `baransoftware.app` (Porkbun) DNS to Cloudflare Pages for this repository
- [ ] Confirm HTTPS certificate on `https://baransoftware.app`
- [ ] Decide whether `www.baransoftware.app` redirects to apex (recommended)
- [ ] Update App Store Connect Support URL / Marketing URL / Privacy Policy URL to:
  - Support: `https://baransoftware.app/support/`
  - Marketing: `https://baransoftware.app/apps/donorman/`
  - Privacy: `https://baransoftware.app/privacy/donorman/`

## Apple Developer Program / organization

- [ ] Legal entity name for organization enrollment (site currently brands as “Baran Software”; DonorMan copyright text still references David Baran)
- [ ] D-U-N-S number and organization address (not published on the site)
- [ ] Organization phone number
- [ ] Dedicated support email on `baransoftware.app` (e.g. `support@baransoftware.app`) — not provisioned in materials reviewed
- [ ] Confirm whether copyright line should remain “David Baran”, “Baran Software”, or a registered entity name

## DonorMan App Store

- [ ] Public App Store URL — **not live** as of investigation (`https://apps.apple.com/us/app/donorman/id6829261100` returned 404)
- [ ] Connect Apple ID **6829261100** and bundle **`com.docbaran.donorman`** are documented in `donorman/app-store/README.md`
- [ ] Replace “web demo / preparing for App Store” CTAs with App Store badge + URL when published
- [ ] Add `PrivacyInfo.xcprivacy` to the iOS project if required for third-party / SDK declarations — **no `.xcprivacy` file found** in DonorMan during investigation
- [ ] Confirm whether optional **results screenshot share** (html-to-image + system share sheet) should be mentioned explicitly in the privacy policy (not covered in `app-store/PRIVACY.md`)

## DonorMan technical privacy notes (for reviewers)

Observed from source (do not treat as marketing claims beyond the published privacy policy):

- Dependencies include Capacitor iOS shell, `html-to-image`, Lucide, Next.js / React
- No advertising or analytics SDKs in `package.json`
- Info.plist reviewed: no camera / photo library / location usage strings; `ITSAppUsesNonExemptEncryption` = false
- Service worker / PWA path may cache static assets when used as a web app

## HemoMan

- [ ] Finalize public product name subtitle / App Store listing copy
- [ ] Produce App Store screenshots and promotional text (none packaged like DonorMan’s `app-store/` folder)
- [ ] Publish a final privacy policy (current page is **pre-release notes** from README/source)
- [ ] Confirm App Privacy nutrition labels (camera/photos for OCR assist likely need declaration when shipping)
- [ ] Add `PrivacyInfo.xcprivacy` when shipping a native iOS binary — **not found** in HemoMan tree
- [ ] Capacitor / App Store packaging called out as later work in HemoMan README (“Do not ship Capacitor in v1 — structure only”)
- [ ] Bundle ID / Connect Apple ID for HemoMan (not found in materials reviewed)

## Website content hygiene

- [ ] Optional company About page with verified registration details
- [ ] Optional Terms of Use if required by counsel
- [ ] Review scientific citations remain aligned with in-app formula documentation
- [ ] Close or retarget open DonorMan PRs that are not part of the mainline calculator experience

## Cloudflare Pages setup (suggested)

1. GitHub → connect `docbaran-commits/BaranSoftware-Website`
2. Build command: none (static site)
3. Build output directory: `/` (repository root)
4. Custom domain: `baransoftware.app`
5. Enable Always Use HTTPS
