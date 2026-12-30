---
title: Sequence ops, generate & evolve
description: Shift + white key operations, generator algorithms, evolve, and undo.
sidebar:
  order: 5
---

## Sequence operations

Hold **Shift** and press a white key. Each operation's name is printed vertically next to its key.

| Key | Op | What it does |
|---|---|---|
| 1 | **Dbl** | Doubles the pattern. In the MkII 4.0 beta (MkII beta 4), this copies all 8 drum lanes. |
| 2 | **Inv** | Inverts pitches around the base pitch. |
| 3 | **Gen** | Generates a new sequence with the algorithm set in Seq Ctl. |
| 4 | **Evo** | Evolves the current sequence with the style set in Seq Ctl. |
| 5 | **Sh-L** | Shifts the sequence one step left. |
| 6 | **Sh-R** | Shifts the sequence one step right. |
| 7 | **Mute** | Mutes the Part. Same as muting on the Part page. |
| 8 | **Clear** | Resets every parameter and marks the Preset empty. |

The Clear combo can be changed to **Shift + Edit + white key 8** with the CLEAR setting in Globals, to make accidental clears harder.

## Generators

Pick the algorithm with **GEN** in Seq Ctl. Some have a parameter, such as density (DENS), in the next column.

| Code | Algorithm |
|---|---|
| **ACD1** | Acid 1: 16 steps at 1/16, varied intervals including minor seconds and tritones. Gates and velocity at 50% with a few accents. |
| **ACD2** | Acid 2: like ACD1 with some glides. |
| **ACD3, ACD4** | Like ACD1 and ACD2, but leave Seq Ctl settings alone. |
| **BRL1** | Berlin School: 8 steps at 1/8, emphasis on octaves and fifths. |
| **BRL2** | Like BRL1, but leaves Seq Ctl settings alone. |
| **357** | A 3, 5, or 7-step cell repeated to the sequence length. |
| **OBL1** | Obliq: a 2 to 7-step cell, repeated and evolved. Affects Pitch, Gate, Velocity, and Step Length. |
| **OBL2** | More radical than OBL1. |
| **RND1** | Randomizes Pitch and Gate. |
| **RND2** | Randomizes Pitch, Gate, Velocity. |
| **RND3** | Randomizes Pitch, Gate, Velocity, Step Length, Ratchet. |
| **ECLG** | Euclidean pattern on gates only. |
| **TEK1** | Tekno: random patterns on a minimal set of pitches, all gates 50%. Use density for note count. |
| **TEK2** | Like TEK1 with some tied notes. |
| **BM1** | Broken Mirror: cells of 2, 4, or 8 pitches with some reordering to break symmetry. All gates 50%. Use density for note count. |
| **BM2** | Like BM1 with some tied notes. |

:::note[Changed in MkI 2.9.90 and MkII 2.9.61]
TEK1, TEK2, BM1, and BM2 were added in MkII 2.9.61. On the MkI, unfinished versions appeared in 2.9.47, with BM1 and BM2 called **TCH1** and **TCH2**. MkI 2.9.90 finished and renamed them. The MkI 2.9.47 notes also list EC-P, MINM, OSTN, and HEVY as unfinished generators. They aren't in the v3.0 guide, and no note says they were removed.
:::

Drum Parts have their own generators. See [Drum Parts](/parts/drum-parts/#drum-generators).

:::tip
Generated results change a lot depending on settings the generator doesn't touch, such as Glide and Rate. For constant variation, add chance ops. For a wider pitch range, point a sub-sequencer at semitones or octaves.
:::

## Evolve

Set the style with **EVO** in Seq Ctl, then trigger with **Shift + white key 4**.

| Style | What it does |
|---|---|
| **Low, Medium, High** | Increasingly complex changes, including new pitches. |
| **SWIZ** | Swizzle: shuffles pitch, gate, and velocity values without adding pitches or steps. |
| **SW-P, SW-G, SQ-V** | Swizzle Pitch, Gate, or Velocity only. |

The swizzle styles were added in MkI 2.9.90 and MkII 2.9.61. Earlier builds only have Low, Medium, and High.

## Undo and saving edits

Every Part has an edit buffer. Choosing a Preset copies it to the buffer, and your edits are written back when you pick another Preset, save the Project, or save manually.

- **Cue + Prev** (or **Edit + Prev**): revert edits to the current Preset.
- **Cue + Next** (or **Edit + Next**): save edits now.

This also works as a performance move: mangle a sequence, then revert it.

The edit buffer and undo were added in MkI 2.9.1. Older firmware has no undo.

## Reset all

**Shift + Prev** resets every sequence and sub-sequence to step 1 at the next barline.
