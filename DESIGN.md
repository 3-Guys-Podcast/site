---
name: 3 Guys in a Basement
description: The website of a podcast where three friends of twenty-some years give themselves homework and report back.
colors:
  basement-navy: "#14202e"
  panel-navy: "#1b2c3d"
  band-teal: "#10333f"
  cream: "#f3ede2"
  label-gray: "#9aa3ad"
  quiet-gray: "#7d8994"
  rule-navy: "#2a3d51"
  bulb-orange: "#f86a26"
  teal-light: "#a9e3ea"
typography:
  display:
    fontFamily: "Bebas Neue, Inter Variable, system-ui, sans-serif"
    fontSize: "3.25rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0.02em"
  headline:
    fontFamily: "Inter Variable, Inter, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Inter Variable, Inter, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.2
  body:
    fontFamily: "Inter Variable, Inter, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Inter Variable, Inter, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    letterSpacing: "0.08em"
rounded:
  sm: "4px"
  md: "8px"
  lg: "14px"
spacing:
  "1": "2.8px"
  "2": "5.6px"
  "3": "8.4px"
  "4": "11.2px"
  "6": "16.8px"
  "8": "22.4px"
components:
  button-primary:
    backgroundColor: "transparent"
    textColor: "{colors.bulb-orange}"
    rounded: "{rounded.md}"
    padding: "5.6px 10px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.cream}"
    rounded: "{rounded.md}"
    padding: "5.6px 10px"
  rate-current:
    backgroundColor: "{colors.bulb-orange}"
    textColor: "{colors.basement-navy}"
    rounded: "6px"
    padding: "5.6px 8.4px"
  card:
    backgroundColor: "{colors.panel-navy}"
    textColor: "{colors.cream}"
    rounded: "{rounded.md}"
    padding: "8.4px"
  input:
    backgroundColor: "{colors.panel-navy}"
    textColor: "{colors.cream}"
    rounded: "{rounded.md}"
    padding: "6px 10px"
    height: "36px"
  mini-player:
    backgroundColor: "{colors.panel-navy}"
    textColor: "{colors.cream}"
    padding: "11.2px 16.8px"
---

# Design System: 3 Guys in a Basement

## Overview

**Creative North Star: "The Basement Rec Room"**

The site should feel like walking down the stairs into a finished basement on a weeknight: dark paneling, one warm bulb over the table, three friends already mid-conversation. Everything comes from the cover art. The ground is the basement's navy, the text is the cream of the cover lettering, and the single warm color is the bulb's orange. Nothing is polished past the point where it stops feeling lived in.

The show is two hours of people who have known each other for twenty-some years, so the site gets out of the way of the audio. Its loudest moments are the page titles, set in a condensed poster face that echoes "3 GUYS / BASEMENT" on the cover. Everything else is quiet Inter on navy. The voice in the copy is self-deprecating ("nobody asked for this, we made it anyway") and the design should never undercut it by looking like it spent money.

It rejects four looks outright: the slick tech startup (gradients, glassy cards, purple-blue glow), the corporate media network (NPR or iHeart polish, ad slots, stock photos), the bro-cast (neon, shouting, energy-drink hype), and the cutesy (bubbly shapes, pastels, cartoon icons).

**Key Characteristics:**
- Warm, curious, honest, funny and unpretentious, all at once.
- One dark ground, one warm accent, one cream ink.
- Poster-face titles, plain-spoken body text.
- Audio first: the play button and the chapter times are the main way in.
- Flat panels on navy, outlined by hairlines rather than lifted by shadows.

## Colors

A dark, warm-leaning palette taken straight off the cover: basement navy, cream ink, one bulb orange, and a teal kept for calm bands.

### Primary
- **Bulb Orange** (#f86a26): the cover's orange. Only for things you can act on: links, the play button, outline buttons, the current playback rate, chapter times, focus rings and the progress fill. Hover lightens it 20% toward white (`color-mix(in oklab, #f86a26 80%, white)`).

### Secondary
- **Band Teal** (#10333f): the ground of full-width bands ("Around the basement", "Give Us Homework") that break up the home page.
- **Light Teal** (#a9e3ea): labels sitting on Band Teal, so they read as part of the band rather than washed-out gray.

### Neutral
- **Basement Navy** (#14202e): the page ground.
- **Panel Navy** (#1b2c3d): cards, inputs, the latest-episode block and the mini player.
- **Cream** (#f3ede2): body text, headings and titles.
- **Label Gray** (#9aa3ad): static labels, kickers, episode numbers, metadata and placeholders.
- **Quiet Gray** (#7d8994): the footer.
- **Rule Navy** (#2a3d51): hairline dividers and card outlines.

### Named Rules
**The One Bulb Rule.** Orange means "you can tap this". A heading, label or decoration that does nothing is never orange; it is Cream or Label Gray.

**The One Orange Rule.** There is one orange (#f86a26) and its hover tint. No second orange family, no lighter orange for text.

**The Band Label Rule.** Text on Band Teal is Cream or Light Teal, never gray.

## Typography

**Display Font:** Bebas Neue (fallback Inter, system-ui). A condensed poster face that matches the cover's lettering, always uppercase.
**Body Font:** Inter Variable (fallback Inter, system-ui). Plain and very readable, it carries everything that isn't a page title.

Both fonts are served from the site itself; no request goes to Google Fonts.

### Hierarchy
- **Home title** (Bebas Neue 400, up to 5rem, line-height 0.9, tracking 0.02em, uppercase): "3 Guys in a Basement" only. Sized to its column (`min(5rem, 100cqi / 8.6)`) so it stays on one line on desktop and tablet; on phones it breaks like the cover, "3 GUYS / IN A BASEMENT".
- **Display** (Bebas Neue 400, 3.25rem; 2.5rem under 680px; line-height 0.95, tracking 0.02em, uppercase): every page title (h1) and "Start here".
- **Headline** (Inter 500, 2rem, line-height 1.12, tracking -0.015em): section headings (h2).
- **Title** (Inter 500, 1.0625rem, line-height 1.2): card titles and episode names in lists.
- **Body** (Inter 400, 0.9375rem, line-height 1.55; intros 1.0625rem; prose 1rem at line-height 1.65; capped at 65ch): paragraphs, show notes, bios.
- **Label** (Inter 400, 0.8125rem, tracking 0.08em, uppercase, Label Gray): section eyebrows, card kickers, episode numbers.
- **Small** (Inter, 0.75rem): metadata, timestamps, footer. Nothing on the site is smaller than 12px.

### Named Rules
**The Poster Title Rule.** Bebas Neue is for page titles and "Start here" only. Card titles, episode names, section labels and body text stay Inter.

**The Clean Last Line Rule.** Paragraphs use `text-wrap: pretty`; list items, card blurbs and intros use `text-wrap: balance`. No paragraph should end on a single word.

## Layout

A single full-width column with generous side padding (22.4px), no centered max-width container. Pages with a cover put it on the right. Home: the cover (300px) sits beside the title and intro only, the title on its top edge and "New here? Start here" on its bottom edge; the latest episode and everything below run full width, so no empty column opens up. Episode and About: a two-column grid, `1.35fr / 380px`.

- **Breakpoints:** 900px (two columns stack; the home cover shrinks to 200px and stays beside the title; 320px elsewhere) and 680px (phone: a 96px home cover beside a two-line title, the nav folds behind a Menu button, the episode list drops its date and length, tap targets grow to 44px).
- **Grids:** cards `repeat(auto-fit, minmax(240px, 1fr))`; hosts `repeat(auto-fit, minmax(200px, 1fr))`; episode rows `64px / 1fr / 120px / 90px`.
- **Spacing rhythm:** a 2.8px base (2.8, 5.6, 8.4, 11.2, 16.8, 22.4). Sections sit 22.4px apart; items inside a section 16.8px.
- **Measure:** reading text is capped at 65ch.

## Elevation & Depth

Mostly flat with tonal layering: Basement Navy is the floor, Panel Navy sits one step up, Band Teal marks full-width breaks. Depth comes from a 1px hairline more than from shadow.

**Shadow Vocabulary:**
- `0 0 0 1px #3f424d` (small): a hairline outline on cards.
- `0 0 0 1px #595d6c, 0 6px 18px rgba(0,0,0,0.55)` (medium): the cover art only, so it sits on the page like a record sleeve.
- `0 0 0 1px #9397ab, 0 16px 40px rgba(0,0,0,0.65)` (large): dialogs.

**The Hairline Rule.** A panel is set apart by an outline or a tonal step, not a floating drop shadow. Only the cover and dialogs cast a shadow.

## Shapes

Gently rounded and consistent: 8px on cards, buttons, inputs and the cover; 14px on dialogs; 4px for small details. Round shapes are reserved for the play buttons and the chapter dot. Dividers are 1px Rule Navy; freestanding rules may fade out at both ends.

## Components

### Buttons
Outlined, never filled.
- **Primary** (outline): Bulb Orange text and 1px Bulb Orange border, transparent fill, 8px radius, 14px Inter 500. Hover fills 12% orange; pressed 22%.
- **Secondary**: Cream text, Rule Navy border. Hover fills 7% cream.
- **Ghost**: Bulb Orange text, no border, tight padding.
- **Disabled**: 45% opacity. **Focus**: 2px Bulb Orange ring, 2px offset.

### Playback rate (chips)
Small 12px text buttons ("1×", "1.25×", "1.5×") in Label Gray. The current rate is an outlined Bulb Orange pill, and carries `aria-pressed`. Speed buttons live on the episode page; the home card leaves them out, so play leads. The play button is 44px with a 2px ring.

### Cards
Panel Navy, 8px radius, a hairline outline. Anatomy: an uppercase Label Gray kicker, an Inter 500 title, a short blurb, and a metadata line in Label Gray. The whole card is the link.

### Inputs
Panel Navy fill, 1px Rule Navy border, 8px radius, 36px tall, 14px text, Label Gray placeholder. Hover lightens the border; focus turns it Bulb Orange. Errors are announced (`role="alert"`) in orange.

### Navigation
A plain row: the cover thumbnail and "3 GUYS IN A BASEMENT" wordmark on the left (it is the link home; there is no Home item), text links on the right in Label Gray at 14px. The current page, and hover on devices with a pointer, turn Bulb Orange. On phones a Menu button opens the links as a 44px-per-row list.

### Episode rows
A four-column grid (number, title and teaser, date, length) with a hairline under each row. The number is Label Gray in tabular figures. Hover tints the row Panel Navy.

### Chapter list (signature)
Each chapter is a full-width button: a current-chapter dot, the time in Bulb Orange tabular figures, then the chapter name. A "Copy link" button at the end copies a link cued to that moment. On phones every row is at least 44px tall.

### Mini player (signature)
A bar fixed to the bottom of the screen, hidden until something plays, and kept across page changes. Panel Navy with a hairline top border. A round play button that turns into pause while playing, the episode title and chapter, a 6px rail with a Bulb Orange fill inside a 24px drag area, and the elapsed and total time.

## Do's and Don'ts

### Do:
- **Do** keep Bulb Orange (#f86a26) for things that can be tapped or clicked.
- **Do** set page titles in Bebas Neue, uppercase, and everything else in Inter.
- **Do** keep the home title on one line on desktop and tablet; on phones break it "3 GUYS / IN A BASEMENT".
- **Do** leave underlines off standalone links (nav, buttons, cards, chapter times, footer). Only links inside running sentences keep a faint underline, because orange on cream text is 2.55:1 (WCAG 1.4.1). Chapter times in show notes are bold instead.
- **Don't** repeat the latest episode in "Around the basement" when an older pick exists.
- **Do** use Cream or Light Teal (#a9e3ea) for text on Band Teal (#10333f).
- **Do** run every local image through Astro's image component, so it ships as AVIF or WebP at the size it is shown.
- **Do** keep text at 12px or larger, and tap targets at 44px or larger on phones.
- **Do** put heading levels in order (h1, then h2, then h3) on every page.
- **Do** keep the copy in the show's own voice: first names only, self-deprecating, plain.

### Don't:
- **Don't** make a static label or heading orange.
- **Don't** add a second orange, a gradient or a glow.
- **Don't** put gray text on Band Teal.
- **Don't** add drop shadows to cards; use the hairline.
- **Don't** link anything for listening to the podcast to YouTube. Song pages may link to YouTube.
- **Don't** use stock photos, ad slots, neon, pastel or bubbly rounded shapes.
- **Don't** load fonts from Google; serve them from the site.
