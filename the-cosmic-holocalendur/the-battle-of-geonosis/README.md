# The Battle of Geonosis

Extract the project folder and open `index.html` in a browser.

The title uses ten 4 px units for a font size of 40 px. The white first line
and red second line are separated by one 4 px unit. On desktop, the title
sits 32 px from the top and 40 px from the left. On narrow screens, both
insets are 24 px.

The instance label (First) appears without parentheses above the title,
with a 4 px bottom margin and no top margin. The title is followed by a
20 px gap and the 20 px date. The CSS-drawn placeholder icon is fixed at the centre of
the viewport in a separate layer outside the main content. Opening the
sidebar, scrolling, or changing the content layout does not reposition it.
Foreground content remains readable over the icon. The battle overview sits at the bottom left
on wider screens and stacks on narrow screens.

The Battle Order menu is collapsed on initial load. Open it to see the
Galactic Republic and Confederacy of Independent Systems formations.
Its contents scroll independently; the menu heading remains visible.
Both Units headings are reserved for future information.

## Death Star font

Death Star Regular by Dennis Ludlow (Sharkshock) is bundled in `fonts/` and
loads locally when you open the page. The author's original readme is included
alongside the font.
