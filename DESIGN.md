# Portfolio visual system

Author: Neil Mitchell
Last modified by: Neil Mitchell

## Direction

A photographic career portfolio. The opening pairs a large, direct delivery statement
with Neil's portrait and five links to the roles in his career. The rest of the site alternates
quiet narrative sections, a structured career chronology, illustrated independent work,
and a strong closing invitation.

## Typography

Manrope variable, weights 400 to 800, locally hosted as a 25 KB Latin WOFF2.
The font's SIL Open Font License is retained in public/fonts/OFL-Manrope.txt.
Display headings use large fluid sizes and close tracking; body copy has generous line
height and a bounded reading width.

## Colour

Warm near-white canvas and forest ink in light mode. Forest charcoal and pale neutral
text in dark mode. The photographic hero and contact use a fixed dark forest canvas
with emerald accents. Shared semantic colours are defined in app/redesign.css.

## Composition

1280 px maximum shell, fluid outer gutters, and deliberate mobile stacking.
The current role receives more space; previous roles use native disclosures.
Projects use large original artwork beside concise evidence and a case-study link.
The header and mobile menu link to About, Experience, Works, Approach, Expertise,
Impact and Contact. The active section is highlighted as the reader scrolls.

Keep button and pill links free of arrows. Simple horizontal arrows may accompany
text links. Omit decorative arrows, the hero scroll prompt, and the standalone
signature beneath the About heading.

## Sharing and repository identity

Sharing cards carry the same portrait, Manrope typography, and dark forest canvas as the hero.
The cards retain their pale lime accents. The homepage card uses “Complex work. Clear direction.” with Neil's name
and applied AI/ML project context. The Works collection has a separate card using its own
“Ideas, made practical.” introduction. Keep text legible at a small message-card size.

Website cards use 1200 x 630 px; the GitHub repository card uses 1280 x 640 px. Use an opaque
background and keep essential text and the face clear of the outer edges. The README shows
a real homepage screenshot. Case-study artwork retains its reviewed source terms and provenance.
See [the asset inventory](docs/brand-preview-audit.md#asset-inventory).

## Motion and access

The emerald border turns once on entry. Hovering over the portrait or focusing a
career link shifts the border while the photo stays still. Reduced motion keeps
the entire frame static. Server-rendered copy remains available without
JavaScript.

## CSS ownership

app/globals.css retains the shared foundation and existing case-study primitives.
app/redesign.css defines the refreshed palette, typography, navigation, hero, about,
impact, contact, and footer. app/career.css owns career, approach, and expertise.
app/works-refresh.css owns the project feature, works index, and case study.
