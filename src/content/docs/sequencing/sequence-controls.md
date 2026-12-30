---
title: Sequence controls
description: Seq Ctl pages for length, direction, rate, transposition, generation, free run, presets, and MIDI.
sidebar:
  order: 2
---

Press the yellow **Seq Ctl** button above the second OLED for sequence-wide settings for the current Part. Turn encoder 9 to scroll between pages.

This page groups the settings by function, because their page numbers have moved between firmware versions. See [Where each setting is](#where-each-setting-is).

## Main page

The first page holds the eight most-used settings.

| Setting | What it does |
|---|---|
| **START, LEN** | Start step and pattern length within the Part's maximum length. |
| **DIR** | Direction. See [Directions](#directions). |
| **RESET** | Reset automatically, every *n* beats, or externally (EXT, or T1 to T3 on the MkII Expander). See [External resets & triggers](/system/sync/#external-resets--triggers). |
| **RATE, MODE** | Step rate. See [Rate modes](#rate-modes). |
| **OCT, TRANS** | Octave and semitone transposition for all notes. |

On this page the mini-keyboard sets transposition, and **Prev / Next** shift it down or up an octave.

### Cue editing

Every setting on the main page can be cued: push the encoder, turn to choose a value, then push again to latch it. **Shift + Cue** latches all pending cues at once. Latching follows the Part's **Preset Sync** setting (none, beat, bar, 2 bars, or pattern).

If ENC SW in Globals is set so encoder pushes do something else, hold **Cue** and push the encoder to start and latch a cue.

:::note[Changed in MkI 2.9.47 and MkII 3.0.94]
Before MkI 2.9.47, a latched cue didn't wait for Preset Sync. Following the 2-bar setting is MkII only, from 3.0.94.
:::

### Directions

Forwards, backwards, alternating with or without repeated ends, and random.

The **4.0 beta** (MkI beta 1, MkII beta 7) adds:

| Mode | Behavior |
|---|---|
| **FWD2** | Steps forward two at a time. |
| **RW1** | Random walk: forward or backward, equal odds. |
| **RW2** | Forward, backward, or stay, equal odds. |
| **RW3** | Forward, forward two, backward, or stay, equal odds. |
| **RWC** | Custom random walk, with probabilities set on Seq Ctl page 3. |

### Rate modes

| Mode | Meaning |
|---|---|
| **MDV** | Musical divisions (default). |
| **PCT** | Percent of a beat. |
| **SPD** | Speed, higher is faster. |
| **X16, X8T, X8** | Crossfade modes. Phase-based: the rate drifts faster or slower than 16ths, 8th triplets, or 8ths. Wider range than P modes. |
| **P16, P8T, P8** | Phase modes. Same idea with a narrower range. |
| **1/1 to 32/32** | Fractions of a beat. The range was extended to 32/32 in MkI 2.3.5. |
| **T1, T2, ... / RUN, CLK, RST** | Step the sequence from an external trigger. See [Sync](/system/sync/#stepping-from-external-triggers). |

Trigger modes come before fractional modes in the list. **Shift + turn** moves through the list faster.

## Generate, evolve, fill, and mask

| Setting | What it does |
|---|---|
| **GEN** | Generator algorithm used by Shift + Gen. Some algorithms add a parameter in the next column. See [Generators](/sequencing/sequence-ops/#generators). |
| **EVO** | Evolve style used by Shift + Evo. See [Evolve](/sequencing/sequence-ops/#evolve). |
| **Fill Enable** | Whether [Fills](/performance/fills/) affect this Part. Off by default. |
| **Mask** | Masked modulation. A masked modulation source only applies to selected steps. Works only with per-step targets such as Pitch, Gate, Velocity, and Ratchet. |

The mini-keyboard can also be disabled from Seq Ctl, which frees up Cue and Edit shortcuts on Seq Ctl pages.

## Free run

Sets independent run lengths for individual parameters, so they cycle against the main pattern. Odd lengths against an 8 or 16-step pattern give continuous variation.

- **MkII:** Pitch, Gate, Velocity, Ratchet, Chance-1, Chance-2.
- **MkI:** Gate and Velocity. Step Length follows the Gate setting.

:::note[Changed in MkI 2.9.14 and MkII 2.9.72]
- **MkI 2.9.14:** Free run for Velocity was added, and Step Length began following the Gate setting. Before, Gate was the only free-run parameter and it covered gate time alone.
- **MkII 2.9.72:** Both Chance sets can free run. Before this build they couldn't both do so.
:::

## Randomize

Adds random variation to **Velocity** and **Timing** (groove).

## Key, scale, and tuning

**KEY** and **SCALE** override the global key and scale for this Part. **TUN** sets the tuning. See [Keys, scales & tunings](/sequencing/keys-scales-tunings/).

## Presets and display

| Setting | What it does |
|---|---|
| **Preset Sync** | When Preset changes happen: immediately, next beat, next bar, every 2 bars (MkII only), or end of pattern (PTN). Bar is the default. |
| **Reset on Preset Change** | Whether the sequence resets when you change Presets. |
| **TRNS Link** | MkII, or MkI with 4.0 beta 2. When on, transposing any linked Part by semitone sets the same TRANS on all linked Parts. |
| **Velocity Readout** | BAR (default) or NUM. |
| **Chance Bar Mode** | Whether the Chance PTN page counts musical bars or pattern repeats. |

Preset Sync also affects when Scenes change. See [Scenes](/performance/presets-scenes/#when-scenes-change).

:::note[Changed in MkI 2.9.47 and MkII 3.0.12]
- **MkI 2.9.47:** Preset Sync was called **Preset Quantize** (PQNT) before this build.
- **MkII 3.0.12:** The 2-bar setting and TRNS Link were added.
:::

## MIDI

| Setting | What it does |
|---|---|
| **CC 1-3** | CC numbers for the three CC lanes on the Velocity pages. Cue settings. |
| **SPR CH** | Chord and Drum Parts only. Spreads notes across four consecutive MIDI channels, starting at the channel set in Routing. Channel 10 becomes 10 to 13. |
| **BANK, PROG** | Per-Preset Bank and Program Change, sent when the Preset is triggered. Bank can be sent as CC 0 or CC 32. Program Change can be sent on the change (good for synths) or slightly early (good for other sequencers). |

## Drum map

Drum Parts only. See [Drum Parts](/parts/drum-parts/#drum-map).

## Where each setting is

:::caution[Unconfirmed]
The v3.0 guide and the MkII 2.9.72 release note give different pages for the settings below, and neither shows which layout the current firmware uses. Scroll with encoder 9 to find them on your unit.
:::

| Setting | v3.0 guide | MkII 2.9.72 note |
|---|---|---|
| GEN, EVO | Page 2 | Not mentioned |
| Fill Enable, Mask | Page 2 | Page 4 |
| Free run | Page 3 | Not mentioned |
| Randomize | Page 4 | Not mentioned |
| Key, Scale, Tuning | Page 4 in the screenshot, page 2 in the text for Key and Scale | Page 2 |
| Preset Sync, Reset on Preset Change, Velocity Readout, Chance Bar Mode | Page 5 | Not mentioned |

TRNS Link is on page 5 (MkII 3.0.12 and MkI 4.0 beta 2), and custom random walk settings are on page 3 (4.0 beta). The MIDI and Drum Map pages have no number in the guide.

On the MkI, build 2.9.90 rearranged pages 2 and 3 to match the v3.0 guide more closely. Earlier MkI builds put Preset Sync and Scale on page 3.
