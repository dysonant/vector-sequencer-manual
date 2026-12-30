---
title: CV modulation
description: The two external modulation inputs and their targets.
sidebar:
  order: 2
---

The Vector has two CV inputs, **Ext 1** and **Ext 2** (also called Mod1 and Mod2), with a range of -5 to +5V. Every Part has two modulation busses that can listen to either or both.

Press **Modulation** and turn encoder 9 to the fifth page.

## Setting up a bus

1. **Source**: EXT1, EXT2, OFF, or (MkII) Part 1's sub-sequencers.
2. **Target**: see below.
3. **Amount**: -100% to 100%. 50% is a good start. At 100%, the input can sweep the whole range of the target.

:::note[Changed in MkII 4.0 beta]
New Parts start with **PIT2** as the target (MkII beta 13-15). The notes don't say what the default was before.
:::

Modulation is calculated at the start of each step: the current value is read and moved up or down by the input. Parameters under CV modulation show a superscript **X1** or **X2**.

## Targets

| Code | Target |
|---|---|
| **PIT2** | Pitch, 2-octave range. |
| **PIT5** | Pitch, 5-octave range (about 1V/oct). |
| **POCT** | Pitch, octaves only. |
| **P712** | Pitch, fifths and octaves only. |
| **VELN** | Velocity, narrow range. |
| **VELW** | Velocity, wide range. |
| **GATE** | Gate time. |
| **STLN** | Step Length. |
| **STRP** | Step Repeat. |
| **RCHT** | Ratchet count. |
| **PROB** | Chance op probability. |
| **STRT** | Start step. |
| **LEN** | Sequence length. |
| **DIR** | Direction. |
| **RATE** | Rate. |
| **MUTE** | MkII 3.0.96 and later. Any value above 0 mutes the sequence until it falls to 0 or below. |

Per-step targets can be limited to selected steps with **Mask** in [Sequence controls](/sequencing/sequence-controls/#generate-evolve-fill-and-mask).

## Tips

- Know your source's voltage range. Attenuators and level shifters help get it into -5 to +5V.
- A VCA controlled by one of the Vector's own pitch or velocity CVs is a handy way to scale a modulation signal.
