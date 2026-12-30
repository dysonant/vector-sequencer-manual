---
title: Keys, scales & tunings
description: How pitch is stored, built-in and user scales, and alternate tunings.
sidebar:
  order: 3
---

## Keys

The Vector stores pitches as offsets from a default note. **Key** sets that default note. In the key of C it's MIDI note 60, which outputs 2V from a pitch CV. Because steps are offsets, changing the key moves the whole sequence.

Set the global key and scale on the first Globals page. Override them per Part in [Sequence controls](/sequencing/sequence-controls/#key-scale-and-tuning).

## Scales

A scale limits which offsets are available. Choosing a new scale re-fits every pitch in the sequence.

:::note[Changed in MkI 2.9.94 and MkII 3.0.94]
Quantization became smarter when notes are transposed in the church-mode scales (such as Dorian or Lydian). Other scales still follow the older rules, which Five12 planned to update later.
:::

| Code | Scale | Code | Scale |
|---|---|---|---|
| CHR | Chromatic | HM | Harmonic Minor |
| MAJ | Major | MM | Melodic Minor |
| MIN | Minor | WT | Whole Tone |
| DOR | Dorian | O1 | Octatonic 1,2 |
| PHY | Phrygian | O2 | Octatonic 2,1 |
| LYD | Lydian | PT | Major Pentatonic |
| MIX | Mixolydian | PTM | Minor Pentatonic |
| LOC | Locrian | BLU | Blues |
| M7 | Major 7th chord | D7 | Dominant 7th chord |

## User scales

There are eight user scales, **U1** to **U8** (added in MkI 2.9.47).

1. Dial SCALE past the built-in scales to U1 to U8. A one-octave keyboard graphic appears.
2. Use the mini-keyboard to add or remove notes. Allowed notes are solid, excluded notes are hollow.

While you edit a user scale, notes are quantized on output only. The stored sequence isn't re-quantized until you edit it.

User scales are global. Every Part set to U1 shares it, and user scales are saved in PREFS, so they're available in every Project.

## Tunings

A tuning assigns a voltage to each note for pitch CV outputs. The default is 12-tone equal temperament.

- Choose a tuning with **TUN** in Seq Ctl.
- Several tunings are built in, and many use their own numeric notation.
- You can load up to two tunings in MIDI Tuning Specification (MTS) format from the SD card, on the Tuning page in Globals. Custom tunings are quantized just like the built-in 12-note tunings. Before MkI 2.9.46 they weren't.

Full details are in `TUNING-INFO.txt`, which Five12 includes with 3.x firmware downloads.
