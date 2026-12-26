# Design

Design and content reference for aguesnel.fr. When the site and this file disagree, fix one of them
in the same change.

## Identity

The site shows what ten years of experience taught Adrien Guesnel to do: **understand a business
need, adapt to a team, deliver**. The job title (Développeur Full Stack Senior freelance) and the
technologies support that message and come second.

The look is sober: black, white and grays, large type, thin rules, a lot of space and a few precise
animations. The only accent is the coral dot of the company logo.

- **Logo**: the "A" with its coral dot (`Logo.astro`), in the header, the contact block, the footer
  and the 404 page. The dot comes back as the final period of the main title.
- **Portrait**: once, cut out, in the hero. One file per theme.

## Content

- Every claim is backed by a mission: what was needed, what was done, what came out of it. No
  superlatives and no sentence that any other developer could write.
- Use the vocabulary of the business before the vocabulary of the technology.
- Titles stay those of the missions: Loopaero « Lead développeur », TellDem « Lead développeur
  backend », Bloom Care and Linkup « Développeur Full Stack Senior ». Never « Tech Lead ».
- Say only what was delivered: Bloom Care prepared the Pro Santé Connect, MSSanté and INSi
  integration, it did not integrate them.
- Testimonials are excerpts, word for word.
- Mobility is stated in the hero and the contact block: remote, on site in the Bas-Rhin, two days a
  week in Paris or Lyon.
- The call to action is « Échanger en visio », never « Réserver un appel ». Contact goes through
  Cal.com, LinkedIn and Malt: no form, no email address, no CV download.
- No em dash in copy. `→` in date ranges, read as « à » / « to » by screen readers (`Period.astro`).

## Color

Tokens of `src/styles/global.css`, set with `light-dark()`. The theme follows the system until the
visitor picks one, which is stored in `localStorage` under `data-theme`.

| Token | Light | Dark | Use |
|---|---|---|---|
| `bg` | `#ffffff` | `#08090a` | Page |
| `ink` | `#101113` | `#f5f6f7` | Text, main button, focus ring, selected tab bar |
| `soft` | `#5d6167` | `#969ba3` | Secondary text |
| `panel` / `panel-2` | `#fcfcfd` / `#f4f5f6` | `#101113` / `#16181a` | Window, contact block, menu / tab list |
| `selected` | `#ebecef` | `#212429` | Hover and selected backgrounds |
| `line` | `#e5e6e9` | `#232529` | Decorative rules and borders |
| `glow` / `halo` | `#eef0f3` / `#dfe2e8` | `#1a1d22` / `#343943` | Light behind the hero / the portrait |
| `coral` | `#ff5757` | same | Logo dot only, never text |
| `period` | `#f24444` | `#ff5757` | Final period of the title, darker in light for contrast |
| `available` | `#1f9d55` | `#3ecf7a` | Availability dot |

## Typography

Geist, one variable file hosted with the site (`src/assets/fonts`, SIL Open Font License). Weight
500 for headings, 400 for text.

| Element | Size | Line height | Letter spacing |
|---|---|---|---|
| `h1` | `clamp(38px, 5.3vw, 68px)` | 1.03 | -0.045em |
| `h2` | `clamp(30px, 4.1vw, 50px)` | 1.08 | -0.04em |
| Strength title | `clamp(24px, 2.6vw, 34px)` | 1.14 | -0.03em |
| Text | 16px (hero lead 18px, details 14 to 15px) | 1.55 | |

## Layout

- Container of 1160px, 20px side margins, sections spaced by `clamp(64px, 9vw, 120px)`.
- Rows separated by 1px rules rather than cards. Only the case study window and the contact block
  have a frame.
- 1000px and below: burger menu, two-column strengths, case study image above its text.
- 761 to 1000px (tablet): the portrait stays beside the text and fills the right side.
- 760px and below: one column, portrait under the buttons.
- 560px and below: no call to action in the header. 480px and below: full-width buttons.

## Sections

| Section | Id | Content |
|---|---|---|
| Hero | `top` | Availability and mobility, title, lead, two buttons, portrait, client names |
| Approche | `approach` | Three strengths: title, mission, testimonial |
| Études de cas | `case-studies` | Window with four tabs: need, role, result, technologies, visual |
| Parcours | `experience` | Jobs, then education, domains, languages |
| Expertises | `expertise` | Methods first, then technologies |
| Articles | `articles` | Three Medium articles |
| Contact | `contact` | Call to action, mobility, large logo |

## Motion

Everything sits behind `prefers-reduced-motion: no-preference`.

- On load: the title appears word by word out of a blur, the rest rises, the logo dot rolls in.
- On scroll: `data-reveal` elements rise once; the case study window straightens up as it enters;
  the dot of the large logo rolls in.
- On a tab change: the content of the case study rises, line by line.
- Only `opacity`, `transform` and `filter` are animated. Nothing loops.

## Accessibility

WCAG 2.2 AA in both themes. Rules the design relies on:

- One `h1`, no skipped level, skip link to `main`.
- Case studies follow the tabs pattern (arrow keys, Home, End). Without JavaScript the four of them
  are listed.
- The theme button keeps a stable name and exposes `aria-pressed`.
- The menu closes on a link, on Escape (focus back to the burger), and when focus or a click leaves.
- Links opening a new tab say so to screen readers (`ExternalLink.astro`).
- Controls are at least 44px high.
