---
title: Chance operations
description: Per-step probability operations and their icons.
sidebar:
  order: 4
---

Chance operations add variation to a pattern: skipping or muting a step, jumping, changing pitch, and more. For each step you pick an operation, a probability, and optionally which bars it applies to.

The MkII has two independent sets, **Chance-1** and **Chance-2**. The MkI has one. On the MkII, both can [free run](/sequencing/sequence-controls/#free-run).

## The three pages

Press the Chance button repeatedly to cycle through the pages in this order:

| Page | What it sets |
|---|---|
| **CHANCE PROB** | Probability, 0% to 100%. Shown as a circle around the icon. |
| **CHANCE TYP** | The operation. Default is mute. |
| **CHANCE PTN** | Limit to even bars, odd bars, or every third or fourth bar. Shown as a letter or number at the icon's lower right. |

:::note[Changed in MkII 2.9.66]
CHANCE PROB is now the first page. Before, the order was type, probability, pattern. The MkI notes don't record this change, so an MkI may still open on CHANCE TYP.
:::

Whether PTN counts musical bars or pattern repeats is set by **Chance Bar Mode** in Seq Ctl.

## Operations

![Mute and Skip icons](../../../assets/chance-icons-1.png)

![All other chance operation icons](../../../assets/chance-icons-2.png)

| Operation | Variants |
|---|---|
| Mute | Mute, Un-mute |
| Skip | Skip, Un-skip |
| Jump | Backwards, Anywhere, Forwards, To a specific step (1 to 16) |
| Velocity | Less, More, Max |
| Gate | Shorter, Longer, Tie |
| Ratchet | 2, 3, 4 |
| Pitch Up | Random, Random shift up, Shift up by 1 to 12 semitones |
| Pitch Down | Random, Random shift down, Shift down by 1 to 12 semitones |
| Mute One or More | Drum Parts only. Mutes one or more random voices. |
| Mute Voice | Drum Parts only. Mutes specific voices. |
| Swap Voice | Drum Parts only. Swaps two voices. |

The icons for Mute Voice and Swap Voice above show the four drum lanes of release firmware.

:::caution[Unconfirmed]
In the [MkII 4.0 beta](/parts/drum-parts/), Drum Parts have eight lanes, and some chance ops don't cover all of them. Five12 hasn't said which ones.
:::

:::note[Changed in MkII 2.9.73]
Before this build, velocity and gate operations had no effect in Chance-2.
:::

## Scaling chance live

- The **CHAN SCL** parameter on the [Dashboard](/performance/dashboard/) scales the probability of every chance op in a Part.
- **PROB** is a target for [external CV modulation](/modulation/cv-modulation/).
