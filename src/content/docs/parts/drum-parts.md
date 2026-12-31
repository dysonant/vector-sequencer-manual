---
title: Drum Parts
description: Drum lanes, outputs, drum map, and drum generators.
sidebar:
  order: 3
---

Parts 5 to 8 can be Drum Parts, each with four lanes (Five12 also calls them voices). Create one the same way as a [Chord Part](/parts/chord-parts/#making-a-chord-part), choosing **DRUM**.

:::note[Changed in MkII 4.0 beta]
Drum Parts have **8 lanes** in the MkII 4.0 beta, up from 4. Support arrived in stages:

- **Beta 3:** 8 lanes.
- **Beta 4:** the Double op and Shift + Clear cover all 8.
- **Beta 5:** trigger outputs cover all 8. Gate outputs were still to come, and no later note says they were added.
- **Beta 12:** the screen shows lanes 1 to 4 above lanes 5 to 8, and the Launchpad covers all 8.

Five12 says everything drum-related is meant to cover all 8 lanes, but some [chance ops](#drum-only-chance-ops) don't yet.
:::

## Editing

Drum lanes have no pitch. Instead, each lane has a level (velocity), edited on the Pitch page, which is retitled **DRUM**. Each step shows one column per lane.

A horizontal cursor under the columns marks the lane being edited. Turn encoder 9 to move it and push encoder 9 for selection mode. You can also build patterns with the white keys in **Mute** sub-mode.

## CV and trigger outputs

You can drive drum lanes with:

- Gate and Velocity outputs on the Jack Expander.
- Trigger outputs only.
- Trigger outputs plus Velocity CVs.

Gate and Velocity outputs are assigned the same way as for a Chord Part, with no pitch routing.

### Assigning a trigger to a lane

1. In Routing, scroll to **RUN, CLOCK, RESET** or **J-EXP TRIGS**.
2. Hold **Shift** and turn the trigger's encoder until it shows **D5.1** (about four clicks). D is drums, 5 is the Part, 1 is the lane.
3. Release Shift and turn to choose the Part and lane.
4. Push the encoder to latch.

## MIDI outputs

On a MIDI output's Routing page, turn any encoder to select the Drum Part. **SPR CH** in Seq Ctl spreads lanes across channels.

## Drum map

In Seq Ctl, turn encoder 9 to **DRUM MAP** to set each lane's MIDI note and name.

The Drum Map covers every lane in the Part: four in release firmware, and all eight in the MkII 4.0 beta.

| Encoder | Setting |
|---|---|
| 1 | Lane |
| 2 | MIDI note |
| 3, 4 | Two-character name, shown in the DRUM page title |

## Drum generators

Cell-based algorithms build short random patterns (usually 2 to 8 steps), repeat them to the sequence length, and evolve them.

| Code | Algorithm |
|---|---|
| **CEL1, CEL2, CEL3** | Cell-based, increasing density and complexity. |
| **MAL1, MAL2** | Dual-cell. |
| **ECL1** | Euclidean with a random *k* per lane, up to 16. |
| **ECL2** | Euclidean, sparser on lanes 1 and 2, with velocity randomization. |
| **HYB** | Hybrid: cell-based on lanes 1 and 2, Euclidean on 3 and 4. |
| **SPRS** | Sparse: cell-based, tuned for longer patterns. |
| **RND1, RND2, RND3** | Increasing randomization. |

The v3.0 guide describes these for four lanes. In the MkII 4.0 beta they are meant to cover all eight, but the sources don't say what each one does on lanes 5 to 8.

## Drum-only chance ops

Mute One or More, Mute Voice, and Swap Voice. See [Chance operations](/sequencing/chance/).

In the MkII 4.0 beta, some chance ops don't cover all 8 lanes. Five12 hasn't said which ones.
