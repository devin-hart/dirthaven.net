---
title: "Black Metal Xerox"
description: "A black metal photocopier that runs in the browser: turn any image into stark two-tone xerox art, download it as a PNG."
pubDate: 2026-12-19
tags: ["black-metal-xerox", "image", "black-metal", "web"]
image: "/images/og/xerox.jpg"
draft: false
---

Black Metal Xerox turns a photo into the kind of art that ended up on early-'90s demo covers and flyers: pure black on white, grainy, ink bled into the shadows. Load an image, move three sliders, download a PNG. It runs in the browser at [[xerox.dirthaven.net]](https://xerox.dirthaven.net). Your image never leaves the tab: there's no upload, no account, no server.

## Why

That look came from cheap photocopiers. A copier can't do grey. Every spot on the page is either toner or paper, and a worn drum smears the edges and adds speckle. You can fake it in an image editor with threshold, blur and noise layers, but getting the order and amounts right takes a while every time. This is that chain, set up once, with the knobs named for what they do.

## What it does

- **Darkness.** Where the line between ink and paper falls. Higher swallows more of the image into black.
- **Ink bleed.** How much the shadows spread before the cut. Low keeps fine detail; high melts faces into blobs, like a copy of a copy.
- **Grain.** Speckle mixed in before the cut, so flat greys break up into toner noise instead of hard bands.
- **Paper and Ink.** The two colours. Black on white by default, but any pair works. Pick with a colour picker or type a hex code; swap flips them.
- **Presets.** Five built-in looks, each setting every control:

| Preset | Character |
|---|---|
| Transilvanian | Classic grim black and white, medium bleed |
| Fanzine | Heavy grain and soft edges, like a zine run off at the library |
| Blown-out | Low darkness: most of the image burns away to paper, only the deepest shadows survive |
| Murky | High darkness and heavy bleed: everything sinks into the black |
| Bone & Blood | This site's colours: bone text on the blood-red bleed |

You can save your own looks too. They're kept in the browser.

Dark photos usually need a Darkness nudge after picking a preset. A preset is a starting point, not a filter.

## Getting it out

- **Download PNG.** Renders the full-size image, not the preview, and saves it as `xerox-<your file name>.png`.
- **Exactly two colours.** No in-between pixels, so it prints clean, screen-prints clean, and drops onto a layout without anti-aliased halos.

PNG, JPG and WebP all load, by picker or by dropping the file on the page.

## Under the hood

- **Stack.** TypeScript and Canvas 2D, built with Vite. No framework and no runtime dependencies.
- **One fixed pipeline.** Brightness → seeded grain → Gaussian blur → hard threshold → two-colour map, always in that order. It's pure functions over pixel arrays, so it's unit-tested without a browser.
- **Preview matches export.** The preview works on a copy at most 1600 px on the long side. The grain is always generated at preview size and scaled up for the export, and the blur radius scales with the image. A 3300×4383 export matched the preview at 99.7% of sampled pixels.
- **Seeded grain.** The same image and settings always give the same speckle. Nothing shimmers while you drag a slider.
- **Cached stages.** Grain and blur are cached, so dragging Darkness or changing a colour only redoes the cut, about 7 ms on a 1.6-megapixel image. Grain and bleed changes take about 55 ms. Big blur radii switch from an exact Gaussian to a three-pass box blur that costs the same at any radius.
- **No more "copy of a copy."** There used to be a slider that re-photocopied the result up to eight times. It mostly read as extra blur and cost about 85 ms per pass, so it's gone. The presets were retuned to match what it did.

## Use it

[[xerox.dirthaven.net]](https://xerox.dirthaven.net) · [[source on github]](https://github.com/devin-hart/black-metal-xerox)
