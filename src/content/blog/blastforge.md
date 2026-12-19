---
title: "BlastForge"
description: "A black metal drum sequencer that runs in the browser: program blasts, hear them on a real kit, export MIDI."
pubDate: 2026-12-12
tags: ["blastforge", "drums", "midi", "black-metal", "web"]
image: "/images/og/blastforge.jpg"
draft: false
---

BlastForge is a step sequencer for black metal drums. You click hits into a grid, hear them played on a sampled acoustic kit, and download a `.mid` file to drop into your DAW. It runs in the browser at [[drums.dirthaven.net]](https://drums.dirthaven.net). There's no account, and nothing gets uploaded.

## Why

Programming blast beats in a piano roll is tedious. You're drawing hundreds of identical notes at 32nd-note resolution, nudging velocities one at a time, and the result is either perfectly robotic or a mess. A drum grid is faster to think in: rows are drums, columns are steps, click to add a hit. BlastForge is that grid, built for this genre instead of four-on-the-floor.

## What it does

- **The grid.** 14 drums from kick to china. Click a square to add a hit. Click again for normal, then ghost, then off. Drag along a row to paint. You hear the drum on every click, at the velocity you just set, so you always know you hit the right row.
- **Grids and meters.** 8ths, 16ths, 32nds, 16th and 32nd triplets. 4/4, 3/4, 5/4, 6/8, 7/8 and the rest.
- **Velocity and timing lanes.** A strip under the grid shows the selected drum. In velocity mode you drag bars to set how hard each hit lands (1–127). In timing mode you push hits late or early, up to half a step. Flams keep their spacing.
- **Songs.** Bars play in order, each with its own repeat count, meter, grid and tempo. Bars can share a pattern, so editing one changes all of them. The grid shows 1, 2 or 4 bars side by side. Click into an empty bar past the end of the song and it gets added.
- **Presets.** Traditional, hammer, bomb and Euro/skank blasts, skank and stomp grooves, a 6/8 tremolo beat and a tom roll with a flam. You can save your own.
- **Humanize.** Small random shifts in timing and velocity, set in milliseconds so the feel is the same at 160 or 250 BPM. Hits on the same step drift a few ms apart, like limbs that are never perfectly in sync. A flam guard stops them from smearing into accidental flams. The randomness is derived from a seed, so the same song always sounds the same, and repeats of a bar still differ from each other.
- **A real kit.** Multi-velocity samples with round-robin takes. A ghost note plays a softer recording, not just a quieter copy of the loud one.

## Getting it out

- **Download .mid.** General MIDI drum notes with tempo changes included, so it lands on most drum plugins.
- **Copy for Reaper.** One click puts the song on the clipboard. A small Lua script in Reaper pastes it at the edit cursor as a MIDI item. Browsers can only copy text and DAWs don't share a MIDI clipboard format, so the script decodes the text and inserts the file. It needs SWS. It works under Wine on Linux; that's how it was tested.
- **Share links.** The whole song is compressed into the URL. Send the link and it opens with everything in place. Nothing goes through a server.
- **Project files and import.** Save the full project as JSON. Or drop in a `.mid` from somewhere else: it picks the right grid per bar and keeps any off-grid feel as timing offsets.

Your work autosaves in the browser.

## Under the hood

- **Stack.** Preact and TypeScript, built with Vite. Audio is plain Web Audio with a lookahead scheduler running off the audio clock.
- **One render path.** Everything renders through one function that turns the song into timed notes. Playback, MIDI export and the Reaper clip all use it, so what you hear is what you export.
- **Resolution and undo.** 480 PPQ. Every edit is undoable.
- **Humanize is computed, not stored.** It's recomputed on every render, never saved on the notes. That's why a share link or a project file reproduces the same feel exactly.
- **Samples.** DrumGizmo's [[Muldjord Kit]](https://github.com/sfzinstruments/DrumGizmo.MuldjordKit) (CC-BY 4.0), trimmed to 52 Ogg files, about 650 KB. It's the only freely redistributable kit I found with a china.

## Use it

[[drums.dirthaven.net]](https://drums.dirthaven.net) · [[source on github]](https://github.com/devin-hart/blastforge)

There's a plain-English "How it works" guide under the grid.
