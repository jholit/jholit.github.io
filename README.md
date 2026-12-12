# Jaqweal Holit — writer portfolio

Portfolio built with HTML, CSS and vanilla JavaScript. No installation or build step is required.

## Apply this update

Extract the archive to get the complete `jacks_portfolio_v4.0` project folder, including all assets. Open `index.html` in a browser or use Live Server in Visual Studio Code.

## Layout

- Hero and About: left-aligned copy in a horizontally and vertically centred grid block. The parchment image spans these two sections only.
- Writings: one centered project, The Cosmic Holocalendur | Architectural Writing. The other two projects have been removed.
- Contact: professional email composer and LinkedIn link.
- Header: transparent overlay on the parchment, with the approved J.H. Signature logo on the left and aligned email and LinkedIn icons on the right. Both use matching side padding. LinkedIn opens https://www.linkedin.com/in/jholit/ in a new tab. The footer is unchanged.

The original local serif typefaces and parchment artwork are referenced from `assets/`. Keep these assets in place. The root font size remains 8px. The original Hero and About heading and word-by-word animations run once per section and respect the visitor’s reduced-motion preference. Existing narrow-screen layout support has been retained.

## Branding assets

`assets/branding/` contains the approved Signature concept converted to SVG paths, with transparent backgrounds:

- `jh-signature-black.svg` and `jh-signature-white.svg`: logo variants for light and dark page backgrounds. The header currently uses black.
- `favicon-adaptive.svg`: borderless favicon that switches from black to white according to the browser's `prefers-color-scheme` setting.
- `favicon-black.svg` and `favicon-white.svg`: fixed-colour favicon variants, with 16, 32, 48 and 180px PNG exports.
- `favicon.ico`: transparent black fallback for older browsers; automatic theme adaptation requires SVG favicon support.

The full webpage remains in its existing light theme. When adding a dark page theme later, switch the header logo to the white asset and set the header's inherited ink colour appropriately. The LinkedIn icon follows `currentColor`.

## Email composer

The homepage and Holocalendur landing page share the same modal. It collects the sender’s name, reply email, optional organization, subject and message. The larger composer can be resized diagonally on desktop and expanded/restored using the header button. On small screens it uses a nearly full-screen scrollable layout. Close with the close icon, Escape or a backdrop click.

The form uses a mailto link to open a draft in the visitor’s email application. It does not send directly or require a backend. The visitor must review and send the draft from their email application; a configured application is required. The visible address and mailto links use the address listed on the résumé, `j.w.holit@gmail.com`. Confirm this is the intended public address before publishing. To change it, update the visible recipient link and the form action on both HTML pages. The sender’s entered email is included in the draft body and does not change the email application's actual sending account.

## The Cosmic Holocalendur

The homepage’s **View project** link opens `the-cosmic-holocalendur/index.html`.
From there, **The Battle of Geonosis** opens the first entry and **Return to writings**
goes back to the portfolio’s Writings section.

The project sits in its own `the-cosmic-holocalendur/` folder. The landing page
uses the portfolio’s shared styles, scripts, and branding. The Geonosis entry
keeps its own stylesheet and fonts in the `the-battle-of-geonosis/` subfolder.
