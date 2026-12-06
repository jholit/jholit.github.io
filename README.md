# Jaqweal Holit — writer portfolio homepage (v4.5)

Single-page portfolio built with HTML, CSS and vanilla JavaScript. No installation or build step is required.

## Apply this update

Extract the archive to get the complete `jacks_portfolio_v4.0` project folder, including all assets. Open `index.html` in a browser or use Live Server in Visual Studio Code.

## Layout

- Hero and About: left-aligned copy in a horizontally and vertically centred grid block. The parchment image spans these two sections only.
- Writings: three equal columns, ordered left to right: HOLIX 3D | UX Writing, The Cosmic Consular | Information Architecture, and TBA | Content Writing. Temporary descriptions are retained. On screens 760px wide or narrower, entries stack in the same order for readability.
- Contact: minimal text placeholder until real contact details are supplied.
- Header: transparent overlay on the parchment, with the approved J.H. Signature logo on the left and an outlined LinkedIn icon on the right. Both use matching side padding. LinkedIn opens https://www.linkedin.com/in/jholit/ in a new tab. The footer is unchanged.

The original local serif typefaces and parchment artwork are referenced from `assets/`. Keep these assets in place. The root font size remains 8px. The original Hero and About heading and word-by-word animations run once per section and respect the visitor’s reduced-motion preference. Existing narrow-screen layout support has been retained.

## Branding assets

`assets/branding/` contains the approved Signature concept converted to SVG paths, with transparent backgrounds:

- `jh-signature-black.svg` and `jh-signature-white.svg`: logo variants for light and dark page backgrounds. The header currently uses black.
- `favicon-adaptive.svg`: borderless favicon that switches from black to white according to the browser's `prefers-color-scheme` setting.
- `favicon-black.svg` and `favicon-white.svg`: fixed-colour favicon variants, with 16, 32, 48 and 180px PNG exports.
- `favicon.ico`: transparent black fallback for older browsers; automatic theme adaptation requires SVG favicon support.

The full webpage remains in its existing light theme. When adding a dark page theme later, switch the header logo to the white asset and set the header's inherited ink colour appropriately. The LinkedIn icon follows `currentColor`.

## Email popup prototype (v4.5)

The outlined envelope to the left of LinkedIn opens a native modal dialog. It uses the existing serif font, paper colour, and fine borders. The form has a fixed recipient display, Subject, Message, and Send. Close it using the close icon, Escape, or a click outside the panel; keyboard focus returns to the envelope. Draft text remains while the page stays open.

No email address or delivery service is configured. The recipient currently reads “To: Jaqweal Holit”. Send is disabled, the form displays an availability note, and submissions cannot leave the page. No email is sent and no success message is simulated.

To connect delivery later: replace the recipient display with the verified address, configure an email/form service with that fixed recipient, then replace the prototype submit guard in `script.js`, add validation and delivery feedback, and enable Send. Any private email credentials belong on the service, never in this public project. The popup can be opened locally from `index.html`; no build step is needed.
