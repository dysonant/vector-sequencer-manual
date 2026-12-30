---
title: Sub-sequencers
description: The two CV modulation sequencers in every Part.
sidebar:
  order: 1
---

Each Part has two CV-only sub-sequencers, **S1** and **S2**, for internal modulation. They're up to eight steps long and run at standard musical divisions (down to 32nd notes since MkI 2.3.5). They can modulate transposition, rate, length, and other parameters, and they can be sent straight to an output.

Press **Modulation** and turn encoder 9 to move through five pages: two for each sub-sequencer and one for [external CV modulation](/modulation/cv-modulation/).

## Setting up modulation

1. On the sub-sequencer's first page, set its length, direction, and rate.
2. Choose a target parameter. Min and Max update to the target's range, and the steps start at the target's current value.
3. Turn encoder 8 to **ON** to enable it.
4. Turn encoder 9 to the steps page. The top row is step numbers, the bottom row is each step's offset, and the gray middle row shows the resulting value.

Parameters modulated by a sub-sequencer show a superscript **S1** or **S2**.

**Shift + turn** works on LEN and RATE for faster changes.

## Targets of note

- **FILL** is a sub-sequencer target (added in MkI 2.9.13). Fill is global, so set it on Part 1, or the first Part with Fills enabled.
- Transposition (TRNS) and octave (OCT) sub-sequences are auto-scaled when they modulate PIT5 and POCT through the external modulation page (MkII 3.0.96 and later).
- **NONE** makes a sub-sequencer a plain CV source with no internal target.

## Part 1's sub-sequencers are global

On the MkII, Part 1's S1 and S2 appear as sources on the external modulation page of every Part, including Part 1. Modulation from Part 1 to other Parts is muted when the sub-sequencer's ENABL is off.

:::note[Changed in MkII 3.0.94 and 3.0.96]
Before 3.0.94, each Part's sub-sequencers only worked inside that Part. From 3.0.94 to 3.0.96, modulation sent from Part 1 kept going with ENABL off.
:::

Mute isn't a sub-sequencer target, but you can set a Part 1 sub-sequencer to NONE and use it as the source for a Mute target on the external modulation page.

## Sending a sub-sequencer to an output

1. Press **Global**, then go to the Routing section.
2. Scroll to the page with the output you want.
3. Turn the encoder to pick the Part, then hold **Shift** and turn to pick **S1** or **S2**.

Any Velocity output can do this. In the MkII 4.0 beta (MkII beta 13-15), **CV X** and **CV Y** can as well.
