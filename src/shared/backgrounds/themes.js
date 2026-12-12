// Which background goes with which page. Pure function, so it is easy to test (see themes.test.js).
// To give a page its own look, add a line to RULES (first match wins) and a scene with the same name in scenes.jsx.
export const THEMES = ['hero', 'auth', 'routes', 'payments', 'trips', 'admin', 'calm']

const RULES = [
  [/^\/(how-it-works)?\/?$/, 'hero'],                                          // public front page + How it works
  [/^\/(login|register|recover|verify-email|verify-phone)(\/|$)/, 'auth'],     // sign in / sign up (campus scene)
  [/^\/(search|offers|book|bookings|map-demo)(\/|$)/, 'routes'],               // finding, publishing and booking rides (city map)
  [/^\/(pay|payment|payments)(\/|$)/, 'payments'],                             // bKash screens
  [/^\/trips(\/|$)/, 'trips'],                                                 // trips and live trip (countryside road)
  [/^\/(admin|officer)(\/|$)/, 'admin'],                                       // staff screens: quiet and neutral
]

export function themeForPath(pathname = '/') {
  const p = String(pathname).toLowerCase()
  for (const [re, theme] of RULES) if (re.test(p)) return theme
  return 'calm'                                                                // dashboard, profile, verification, complaints, errors...
}
