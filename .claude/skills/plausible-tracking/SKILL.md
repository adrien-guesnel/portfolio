---
name: plausible-tracking
description: Track a new analytics event with Plausible on this portfolio. Use when adding, renaming, or debugging a Plausible event, or looking up which events the site already fires.
---

# Plausible tracking

## Setup

- `src/layouts/Base.astro` loads the script from `analytics.aguesnel.fr` with `data-domain` set to the current host, except on localhost.
- `src/scripts/home.ts` sends the events (`initTracking`).

## Adding an event

On a link, no JavaScript is needed:

```astro
<a href="/en" data-event="My Event" data-event-props={JSON.stringify({ key: "value" })}>…</a>
```

`ExternalLink.astro` takes the same thing as `event` and `eventProps`. `initTracking` only listens to
links; anything else calls `window.plausible?.("My Event", { props: { key: "value" } })` from
`home.ts`. Props values must be strings.

A link that stays in the same tab waits for the event before leaving, 300 ms at most, so an ad
blocker never blocks the navigation.

## Existing events

| Event | Props | Where |
|---|---|---|
| `Language Switched` | `lang` | Header |
| `Theme Toggled` | `theme` | Header |
| `Book Discovery Call Clicked` | `source`: `nav`, `hero`, `contact` | Meet button (name kept for the history) |
| `Project Card Clicked` | `project`, `link` | Case studies |
| `Outbound: LinkedIn` | | Contact, footer |
| `Outbound: Malt` | | Footer |
| `Outbound: GitHub` | | Footer |
