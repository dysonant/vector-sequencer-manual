---
title: Recording
description: Rec page sources and modes, including step, realtime, transpose, thru, and arpeggiators.
sidebar:
  order: 6
---

Use the **Rec** page to enter or change sequences from the mini-keyboard, a Launchpad, any class-compliant USB MIDI device or host, or a MIDI device on the Jack Expander.

## Settings

1. **REC on/off**: global, so more than one Part can record at once.
2. **REC MODE**: per Part. See below.
3. **REC SOURCE**:

| Source | Input |
|---|---|
| **VKBD** | The Vector's mini-keyboard. Prev and Next shift by octave; the octave shows top-middle of the first OLED. |
| **USBA** | USB A (to device). Choose this to record from a Launchpad's Keys page. |
| **USBB** | USB B (to host). |
| **JEXP** | MIDI In on the Jack Expander. |

## Modes

The second OLED changes with the mode.

| Mode | What it does |
|---|---|
| **OFF** | No recording for this Part. |
| **STEP** | Notes program one step at a time. A cursor marks the next step; move it with encoder 9 (Shift + encoder 9 on the Pitch page). Mono and Chord Parts. Good for custom chords. |
| **ST+T** | Step plus Thru. |
| **TRANS** | Incoming notes transpose the sequence, centered on note 60. |
| **THRU** | Incoming notes go straight to the Part's CV and MIDI outputs, overriding the sequence. Turns the Vector into a MIDI-to-CV converter. The second OLED logs incoming MIDI. |
| **RT-G** | Realtime grid. Mono and Drum Parts. Notes are written to steps as the sequence plays. On Mono Parts, holding a note across steps ties them. |
| **ARP-I** | Arpeggiate inline. While running, playing notes writes an arpeggio into the sequence (pitch and length only). Gate, velocity, chance, and the rest still apply. |
| **ARP-P** | Like ARP-I, but writes to the Part's last Preset instead of the current one. |

### Arpeggiator settings

| Setting | What it does |
|---|---|
| **LATCH** | Keeps the arpeggio playing after you release the keys. |
| **OCT** | Octave range. |
| **MODE** | Note order. |

:::tip
For MIDI-to-CV without putting a Part in THRU, route a USB or Expander MIDI source straight to a CV output in [Routing](/system/routing/#midi-thru).
:::
