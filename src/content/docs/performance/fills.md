---
title: Fills
description: Temporary pattern variations, triggered from the mini-keyboard.
sidebar:
  order: 3
---

A Fill is a temporary variation on a sequence. Fills can be subtle, like a drummer adding a few hits at the end of four bars, or fast and intense. They work on pitched Parts as well as drums.

## Turning Fills on

Fills are global: they affect every Part with Fills enabled. Fills are **off** for every Part by default. Turn on **Fill Enable** in [Sequence controls](/sequencing/sequence-controls/#generate-evolve-fill-and-mask) for at least one Part.

## Triggering

- Hold **Cue** and press a white key. Each key is one of eight Fill Presets.
- Release to stop.
- Hold **Shift** while releasing **Cue** to latch the Fill on.

These work on any step edit page except Seq Ctl, and on the Fills page in Globals. To use them on Seq Ctl, disable the mini-keyboard in Seq Ctl.

While a Fill is active, a small badge with the Fill level appears on the first OLED between steps 3 and 4 (not on Step Len or Seq Ctl pages).

:::note[Changed in 4.0 beta]
From MkI beta 1 and MkII beta 7, the sequence resets on the next bar after a Fill that overrides its length. Release firmware has no automatic reset here.
:::

## Editing Fill Presets

Fill Presets are stored in global prefs. Edit them on the Fills page in Globals; encoder 1 selects the Fill.

| Parameter | What it does |
|---|---|
| **FILL#** | Which of the eight Fill Presets to edit. |
| **LEN** | Temporary override for sequence length. Useful on pitched Parts. |
| **RTCHT** | Turns on ratcheting for all steps. |
| **RMV%** | Chance an existing note is removed. |
| **ADD%** | Chance a note is added where the Mask allows. |
| **MASK** | A 4-track, 16-step on/off pattern: the "bones" of a 16-step drum pattern. |

### How ADD%, RMV%, and the Mask interact

- With a Mask set, notes are only added where the Mask has hits, and only at the ADD% chance. At 50%, about half the Mask's notes are added; at 100%, all of them.
- RMV% only affects notes already in the sequence.
- Balance the two to blend the original and the Fill. ADD% 100 and RMV% 100 replaces the pattern with the Mask.

:::note[Changed in MkI 2.9.14 and 2.9.90]
Fills were new in the MkI 2.9.x betas and moved around as they developed:

- **2.9.10:** Fills introduced.
- **2.9.11 to 2.9.13:** Fill settings were on page 3 of the PARTS section in Globals. **2.9.14** moved them to the General section.
- **2.9.90:** LEN added, the settings put in the order shown here, and the built-in patterns revised. Older notes call the Mask a **Pattern**.
:::

## Fills from a sub-sequencer

FILL can be a sub-sequencer target. Because Fill is global, set it on Part 1, or the first Part with Fills enabled.

## Fills from a Launchpad

See [Launchpad](/performance/launchpad/#fills).
