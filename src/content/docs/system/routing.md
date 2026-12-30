---
title: Routing
description: Assigning Parts and MIDI sources to CV, trigger, and MIDI outputs.
sidebar:
  order: 2
---

Routing is saved with each Project. For every output you choose which Part it listens to. MIDI outputs can listen to up to all eight Parts; CV outputs listen to one.

Press **Global**, then **Next** twice to **ROUTE**. Encoder 9 moves through the pages: six for the Vector, plus three with a Jack Expander.

## CV outputs

| Hardware | Outputs |
|---|---|
| Vector MkI | Two sets of Pitch, Gate, Velocity |
| Vector MkII | Two sets of Pitch, Gate, Velocity, plus CV X and CV Y |
| Expander MkI | Four Pitch, four Velocity |
| Expander MkII | Four Pitch, four Velocity. The Velocity outputs are calibrated and range -3 to +7V, so they can also carry pitch. |

Turn an output's encoder to pick a Part or a USB MIDI source. For Chord and Drum Parts, hold **Shift** and turn to pick the voice.

Hold **Shift** and turn on a Velocity output to send sub-sequencer **S1** or **S2** instead.

Pitch CVs output 2V at startup. On the MkII, Vector Velocity outputs 1 and 2 range [0 to 7V](/sequencing/step-editing/#velocity). For the most accurate velocity, use the Expander outputs.

### CV X and CV Y (MkII)

Assign these to a Part, then hold **Shift** and turn to choose **P** (pitch), **G** (gate), or **V** (velocity).

:::note[Changed in MkII 2.9.72 and 4.0 beta]
- **2.9.65 to 2.9.72:** CV X and CV Y could only output pitch.
- **MkII 4.0 beta 13-15:** Shift + turn also offers the sub-sequencers, **S1** and **S2**.
:::

## Run, Clock, Reset

When not used for sync, these jacks can output clocks at a wide range of rates from the main tempo, or Part-based signals:

| Code | Output |
|---|---|
| **ST*x*** | Step triggers from Part *x* |
| **GT*x*** | Gates from Part *x* |
| **RS*x*** | Reset triggers from Part *x* |
| **D*p*.*l*** | Drum Part *p*, lane *l* |

Trigger outputs use cue editing: turn to choose, push to apply. **Shift + turn** moves through the long list faster.

## Expander triggers (J-EXP TRIGS)

These output clock divisions by default and can be set to any of the Part-based outputs above. Some can be inputs:

- **Expander MkII:** T1 to T3.
- **Expander MkI:** the first six. In RC24, CR/1, or Cr/1 sync modes, triggers 5 and 6 can only be outputs.

See [External resets & triggers](/system/sync/#external-resets--triggers).

## MIDI outputs

USB A, USB B, MIDI-1, MIDI-2, and the Expander's JX MIDI port each have eight slots, so one output can carry all eight Parts. **Shift + turn** sets each slot's MIDI channel.

## MIDI Thru

Any CV or MIDI output can listen directly to a MIDI source (USB A, USB B, or JxMID) instead of a Part. This gives MIDI-to-CV conversion without putting a Part in REC THRU. It handles legato and low-note priority, and passes aftertouch (from MkI 2.9.91).

The MkII 4.0 beta adds [MIDI Zones](/system/midi/#midi-input-zones) as sources, for filtering by channel and note range.
