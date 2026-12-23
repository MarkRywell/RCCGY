# Contact Move and Merch Page Plan

## Goal
Move the current Contact page contact/location section to the bottom of the About page, then replace the public Contact page with a Merch page for shirt product cards.

## Decisions
- The existing contact/location content from `src/pages/Contact.tsx` lines 25-105 should appear at the bottom of `src/pages/About.tsx` after the current legacy/stats section.
- The old `/contact` public route should become `/merch`; do not keep a `/contact` compatibility route unless separately requested.
- Use static merch product cards for now, not cart/checkout/inventory.
- Product cards should use placeholder product data where exact shirt names, prices, sizes, and images are unknown.
- Ordering CTA should link to the existing Facebook page and/or email because no payment flow exists.

## Affected Files
- `src/pages/About.tsx`
- `src/pages/Contact.tsx`, preferably renamed to `src/pages/Merch.tsx`
- `src/App.tsx`
- `src/layout/Nav.tsx`
- `src/layout/Footer.tsx`

## Implementation Steps
1. In `src/pages/About.tsx`, add icon imports:
   - `FiPhone`, `FiMail` from `react-icons/fi`
   - `FaFacebook` from `react-icons/fa`
2. Append the contact/location section from `Contact.tsx` near the bottom of About, after the existing gray legacy section and before the outer About content closes.
3. Preserve the current contact details exactly:
   - Phone: `+63 912 345 6789`, `tel:+639123456789`
   - Email: `rannncrewcgy@gmail.com`
   - Facebook: `https://www.facebook.com/profile.php?id=61565994238694`
   - Location: `Puntod Boulevard, Cagayan de Oro City`
   - Map coordinates: `8.495258,124.652099`
4. Adjust the moved contact section styling only as needed so it fits About:
   - Keep the two-column `lg:flex-row` layout.
   - Keep map height responsive.
   - Use full-width layout consistent with the About page, such as `w-full xl:w-4/5 px-8 md:px-16 lg:px-24 py-12`.
5. Rename `src/pages/Contact.tsx` to `src/pages/Merch.tsx`, or replace its content and component name with `Merch` if the implementer chooses to create a new file and remove the old one.
6. Build the Merch page with:
   - Existing page shell style: `min-h-screen`, `bg-gray-800`, white text.
   - Hero heading: `MERCH` or `RCCGY MERCH`.
   - Hero image can reuse the current Contact hero image or the existing merch image used in `Partners.tsx`: `https://res.cloudinary.com/di8bd6f96/image/upload/v1778573747/rccgy/merch2_yn08pd.jpg`.
   - Intro copy explaining RCCGY shirts are available/orderable.
   - Static product card grid with 3 shirt cards. Suggested placeholder entries:
     - `RCCGY Classic Tee`, `Price TBA`, sizes `S-XL`
     - `RCCGY Training Shirt`, `Price TBA`, sizes `S-XL`
     - `RCCGY Crew Shirt`, `Price TBA`, sizes `S-XL`
   - Each card should include an image area, shirt name, short description, price placeholder, available sizes, and an order CTA.
   - CTA should open Facebook Messenger/profile or mailto with a subject/body for shirt order inquiry.
7. Update `src/App.tsx`:
   - Replace lazy import `Contact` with `Merch`.
   - Replace route `/contact` with `/merch` using `<Merch />`.
8. Update `src/layout/Nav.tsx`:
   - Change `{ href: '/contact', label: 'CONTACT' }` to `{ href: '/merch', label: 'MERCH' }`.
9. Update `src/layout/Footer.tsx`:
   - Change quick link `/contact` / `Contact Us` to `/merch` / `Merch`.
   - Keep the existing `CONNECT WITH US` section unchanged, since contact links remain useful globally.
10. Search for remaining `/contact`, `Contact`, and `CONTACT` references in public navigation/routing and update or remove old references as appropriate.

## Validation
- Run `npm run build` to confirm TypeScript and Vite build pass.
- Run `npm run lint` if existing lint setup is expected to pass.
- Manually verify these pages in the browser:
  - `/about`: contact cards and embedded map appear at the bottom and remain responsive.
  - `/merch`: hero and product cards render on desktop and mobile.
  - Navigation desktop/mobile: `MERCH` link opens `/merch` and active state works.
  - Footer quick link: `Merch` opens `/merch`.
- Verify external links:
  - Phone opens `tel:+639123456789`.
  - Email opens mail client.
  - Facebook opens in a new tab.
  - Google Maps opens in a new tab.

## Risks And Notes
- Product names, prices, sizes, and shirt images are placeholders until real merch details are provided.
- Removing `/contact` means old bookmarked Contact URLs will 404. This matches the no-backward-compatibility default; add a redirect only if legacy URL support is explicitly required.
- The current About file contains `<li>` elements not wrapped in a list. This plan does not require changing them, but the implementer may choose to wrap them in `ul` only if touching that block for semantic cleanup.
