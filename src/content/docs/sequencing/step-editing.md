---
title: Step editing
description: Pitch, Gate, Velocity, CC, Step Length, Repeat, and Ratchet pages.
sidebar:
  order: 1
---

The main edit pages set values per step. Press an edit button repeatedly to cycle through its sub-pages. On most pages, encoder 9 changes all steps at once, or only the selected steps.

## Pitch

| Page | What it sets |
|---|---|
| **Pitch** | Pitch per step in semitones, C1 to C9. Shift + turn changes by octaves. |
| **Glide** | Mono Parts only. Glide time from 0% to 100%. Use longer gates for smooth glides. |
| **Chord** | Chord Parts only. See [Chord Parts](/parts/chord-parts/). |

## Gate

| Page | What it sets |
|---|---|
| **Gate** | Gate time from muted, through very short, up to tied (legato). No MIDI note is sent when the gate is off. Shift + turn jumps between 1%, 50%, and 99%. |
| **Groove** | Nudges a step slightly earlier or later. |

The shortest end of the gate range has four very short settings, added in MkI 2.9.41. They are useful for percussive or plucked sounds through envelopes with a sustain stage.

## Velocity

| Page | What it sets |
|---|---|
| **Velocity** | Velocity CV level and MIDI note velocity. Use a zero gate or a muted step to silence a note. |
| **CC1, CC2, CC3** | Up to three lanes of MIDI CC per step (two on Chord Parts). A CC is sent on every unmuted step once a CC number is set in [Sequence controls](/sequencing/sequence-controls/). |

Velocity displays as bars by default. Switch to numbers with **Velocity Readout** in Seq Ctl. In number mode, **Edit + turn** makes finer changes.

:::note[Changed in MkII 2.9.73]
On the MkII, Velocity outputs 1 and 2 go up to 7V to match the Expander, and the number readout goes up to 7V too. The notes don't give the earlier maximum. MkII 3.0.3 fixed cases where the range still wasn't 0 to 7V.
:::

## Len / Rpt / Rtch

| Page | What it sets |
|---|---|
| **Step Len** | Step length in multiples of the base step time. The divisions are chosen to work best at one step per beat. |
| **Repeat** | Repeats a step up to eight times. |
| **Ratchet** | Splits a step into up to four. |

On the Step Len, Repeat, Ratchet, and Seq Ctl pages, the top-right of the first OLED shows the sequence length in beats, along with a beat counter.

:::note[Changed in MkII 3.0.96]
Before this build the beat counter wasn't on the Step Len, Repeat, and Ratchet pages. The MkI notes don't mention it.
:::

## Chance-1, Chance-2

Per-step chance operations. See [Chance operations](/sequencing/chance/). The MkII has two sets, the MkI has one.

## Skip, Mute, Select

On step edit pages, the white keys skip, mute, or select steps depending on the active sub-mode. Selected steps are what encoder 9 edits and what [masked modulation](/sequencing/sequence-controls/#generate-evolve-fill-and-mask) affects.

- **Shift + Skip / Mute / Select** clears all skips, mutes, or selections.
- **Edit + Skip / Mute / Select** inverts them.
- **Shift + Cue + Skip / Mute / Select** stores the current set for that Part, and **Cue + Skip / Mute / Select** recalls it. Useful live.

## Normalizing

Hold **Shift** and press any edit button to reset every step's value for that page. For example, **Shift + Pitch** returns all pitches to their defaults.

## Follow mode

With Follow on, the display scrolls with the playing step. Toggle it with **Cue + push encoder 9**, or set it with FOLLOW in Globals.

## Sub-page memory

The Vector can return you to the sub-page you last used (Glide, Groove, and so on) when you come back to an edit button. The SUBMEM setting in Globals turns this off, keeps it always on, or sets a time limit of 1 to 5 minutes.

:::note[Changed in MkI 2.9.46]
From MkI 2.3.6 until this build, the Vector always remembered the sub-page for one minute and there was no setting for it. Before 2.3.6, each button always opened its first page.
:::
