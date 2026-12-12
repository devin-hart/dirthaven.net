---
title: "Necrodrone"
description: "A drone synthesizer for Android, built for black metal: detuned saws, cold filters, broken fuzz, tape delay and endless reverb."
pubDate: 2026-10-23
updatedDate: 2026-12-12
tags: ["necrodrone", "android", "synth", "black-metal"]
draft: false
---

NECRODRONE is a drone synthesizer for Android phones. It holds a wall of sound for as long as you let it: detuned saws, cold filters, broken fuzz, tape delay and reverb that can ring for a minute. A keys layer sits on top so you can play melodies over it. The audio engine is native C++ and runs on the phone itself.

The rule it's built around:

> A drone synth, not a drone and a synth. The keys complement the drone; the drone engine is what you shape and edit.

## What it sounds like

It ships with 25 drone presets, from funeral ambience to harsh noise. A few of them:

| Preset | Character |
|---|---|
| FUNERAL FOG | Low, slow saws through a ladder filter that breathes open and shut, swallowed by a cathedral-sized reverb |
| HYMN IN DECAY | A minor-chord choir on a fourth-generation cassette: warbling tape, chewed bits, hiss |
| TRITONE RITE | Root, tritone, octave and a minor 2nd grinding against each other through fuzz and warped tape echoes |
| NECROPOLIS WIND | Mostly noise: wind howling through a resonant band-pass that never stops wandering |
| BLACK SUN | A harsh noise wall: folded square waves, crushed to bits, with a drive that surges on its own |
| UNDER THE RIFFS | A steady E drone built to sit under distorted guitars, with no sub-bass or fizz to crowd the band |
| MONASTERY | Low monks in stone: saws through a vowel filter drifting between oh and oo |
| GUITAR SHROUD | No synth at all: your guitar or voice disappears into endless delay and reverb |

Each drone suggests one of 15 keys presets to play over it. They include COLD STRINGS, CATHEDRAL ORGAN, a CASIO CATACOMB that sounds like a cheap home keyboard left in a damp cellar, and HOWLING WRAITH, a hoover-style wall of detuned saws.

## Playing it

The PLAY tab is home: the pads, two performance sliders, and the loop bar.

- **The pads** are locked to the drone's key and scale: minor, harmonic minor, Phrygian, Locrian, Hungarian and others. You can't hit a wrong note, and how hard a pad "hits" depends on where you touch it.
- **The two performance sliders** default to DARK and SPACE. Tap a slider's name to assign it something else.
- **KEY** at the top locks every preset to one key, so switching drones mid-set doesn't change key under you.
- **Sliders, not knobs.** Every control is a horizontal slider. Drag from anywhere on the row and it moves from where it is, never jumping. Double-tap resets it. Long-press MIDI-learns it.

SOUND has six macro sliders (DARK, MOTION, FILTH, SPACE, ECHO, VOLUME) centred on the preset as it was designed. Under DEEP EDIT is the full synth: voices, oscillators, filters, envelopes, modulation and effects.

## Looping and guitar

- **Audio input:** plug a guitar in through a USB-C audio interface and it runs through the same effects chain as the drone.
- **The looper** records free-length or 4–60 s loops. Each pass can fade and wear like tape generation loss, and it can play at half speed or reversed. Undo, or save one pass as a WAV.
- **FREEZE** grabs the current sound and holds it as a granular texture.

## Recording to tape

NECRODRONE is meant to end up on cassette. The TAPE tab has the helpers:

- **MONO** and **LOW CUT** let you hear what a small mono recorder will keep.
- **STEADY** tames recorders whose automatic level control pumps.
- **A 1 kHz test tone** for setting levels on a deck or 4-track.

The route is phone → USB-C headphone adapter → the recorder's line input. Or play it through an amp and let the recorder's mic catch the room. There's also a 24-bit WAV recorder if you'd rather stay digital.

## Under the hood

- **Engine:** native C++ on Google's Oboe, with a Jetpack Compose UI.
- **Voices:** 6 drone voices that run until you stop them, plus an 8-voice keys layer. The keys can blend their tone toward the drone's patch.
- **Oscillators:** two that morph from sine to square, up to 5× unison, a sub, coloured noise, and per-voice analog drift.
- **Filters:** state-variable LP/BP/HP, a saturating 4-pole ladder, and a vowel formant filter for choirs. Per-voice bit and sample-rate reduction for the cheap-keyboard sound.
- **Modulation:** 3 LFOs and an 8-slot mod matrix. Sources include the audio-input follower, so a guitar can move the drone.
- **Effects:** distortion (tube / fuzz / fold) › bitcrush › chorus › tape delay with wow, flutter and runaway feedback › an 8-line FDN reverb with up to about 60 s decay and octave-up shimmer.
- **MIDI:** USB and Bluetooth. Learn any control. Looper CCs default to something footswitch-friendly. There's a ready layout for the Akai MPK Mini MK3.
- **Testing:** the engine has no Android dependencies, so it renders offline on a desktop. Every preset gets rendered and level-checked against about −17 dB RMS, so switching presets doesn't jump in volume.
- **Presets** are small JSON files that list only what differs from the defaults. Add one to the assets folder and it shows up in the app.

## Get it

Android 8.0 or newer. Download the APK from the releases page and open it on the phone. A USB-C audio interface or MIDI controller is optional. MIT licensed.

- [[releases]](https://github.com/devin-hart/necrodrone/releases)
- [[source on github]](https://github.com/devin-hart/necrodrone)
