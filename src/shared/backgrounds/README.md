# Page backgrounds (Sarwar's shared folder)

Animated, lightweight backgrounds drawn in SVG. No image files, no extra packages, no network requests.

| Pages | Theme | Scene |
|---|---|---|
| `/`, `/how-it-works` | `hero` | Dhaka skyline, mosque, paddy fields, a bike with two riders, a route between two pins |
| Login, Register, Recover, Verify email/phone | `auth` | Campus with the national flag, graduation cap, soft colour glows |
| Search, Offers, Bookings, Map | `routes` | City map with a river, parks and a glowing route |
| Pay, Payment result, Payment history | `payments` | Calm gradient with a soft bKash pink, shield and card icons |
| Trips, Live trip | `trips` | Golden-hour countryside with a bike and live-location rings |
| Admin, Officer | `admin` | Neutral blueprint grid (no motion) |
| Everything else (dashboard, profile, verification, complaints, errors) | `calm` | Quiet shapes and icons |

## How it works
`AppLayout.jsx` renders `<PageBackground />` once. It reads the address, asks `themeForPath()` (themes.js) which theme to use, and draws that scene (scenes.jsx) behind the page.

## Change or add a background
1. New page group: add a line to `RULES` in `themes.js`, and the theme name to `THEMES`.
2. Add a scene with the same name to `SCENES` at the bottom of `scenes.jsx` (copy a small one such as `AdminScene`).
3. `npm test` checks that every theme has a scene.

## Rules kept on purpose
- Colours stay light, so dark headings and white cards keep a contrast of at least 6:1.
- The background is `aria-hidden`, ignores the mouse, is hidden when printing, and all motion stops for people who set "reduce motion".
- The mouse parallax only runs with a mouse (not on touch screens).
