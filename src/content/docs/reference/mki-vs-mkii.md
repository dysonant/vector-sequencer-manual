---
title: MkI vs MkII
description: Hardware and feature differences between the two Vector models and Expanders.
sidebar:
  order: 3
---

## Vector

The MkII has a CPU about 5x faster than the MkI and about 3x the memory.

| | MkI | MkII |
|---|---|---|
| CV outputs | 2 × Pitch/Gate/Velocity | 2 × Pitch/Gate/Velocity, plus CV X and CV Y |
| Chance op sets | 1 | 2 |
| Free run | Gate, Velocity | Pitch, Gate, Velocity, Ratchet, Chance-1, Chance-2 |
| Presets per Part | Fewer at every length | Up to 44 (16-step Parts) |
| Firmware file | `VECTOR.BIN` | `VECTOR2.BIN` |
| Release firmware | 2.9.102 | 3.0.103 |
| Beta firmware | 4.0 beta 2 | 4.0 beta 15 |

MkI Projects load on the MkII, but the conversion is one-way.

## Jack Expander

| | MkI | MkII |
|---|---|---|
| Size | Larger | Smaller |
| Outputs | 4 Pitch, 4 Velocity, 8 triggers | 4 Pitch, 4 Velocity, 8 triggers |
| Velocity outputs | Uncalibrated | Calibrated, -3 to +7V, usable for pitch |
| Trigger inputs | First 6 | T1 to T3 |
| MIDI In | Yes | Mini-jack (adapter needed) |

Both Expanders connect the same way, and both work with both Vectors. See [Installation](/getting-started/installation/#connecting-a-jack-expander) for the firmware each pairing needs.

## Features that differ in release firmware

These are in the MkII release firmware but aren't in the MkI release notes:

- [Templates](/system/projects-sd-card/#templates)
- [TRNS Link](/sequencing/sequence-controls/#presets-and-display) (on the MkI, 4.0 beta 2 has it)
- 2-bar [Preset Sync](/sequencing/sequence-controls/#presets-and-display)
- [Part 1's sub-sequencers](/modulation/sub-sequencers/#part-1s-sub-sequencers-are-global) as a source for every Part
- [MUTE](/modulation/cv-modulation/#targets) as an external modulation target
- [Scenes 17 to 32](/performance/launchpad/#session-page) on the Launchpad

## Features in the 4.0 beta

From the notes for MkI beta 2 and MkII beta 15.

**Both models**

- Random Walk and FWD2 directions
- MIDI CC map
- Sequence reset after Fills that override length

**MkI only, because the MkII already has it**

- TRNS Link

**MkII only**

- 8-lane Drum Parts
- Custom Dashboard pages
- MIDI Input Zones
- Empty Presets that stay empty until edited
- Tap tempo (TT/C sync and manual tap)
- Max tempo 240 BPM
- S1/S2 on CV X and Y
- New Launchpad colors and lane mute layout
