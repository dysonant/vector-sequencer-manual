---
title: MIDI
description: MIDI connections, program change in, zones, CC mapping, and per-Part MIDI settings.
sidebar:
  order: 4
---

## Connections

| Port | Direction |
|---|---|
| **USB A** (to device) | Class-compliant MIDI devices such as keyboards and Launchpads. No hubs. |
| **USB B** (to host) | Computer or iOS device. |
| **MIDI-1, MIDI-2** | 3.5mm TRS outputs. DIN adapters included. |
| **Expander JX MIDI** | MIDI In and Out on the Jack Expander. |

Assign Parts to MIDI outputs in [Routing](/system/routing/#midi-outputs).

## MIDI clock

- **Out**: MIDI Sync Out in Globals turns clock on or off for all MIDI outputs.
- **In**: see [Sync](/system/sync/#midi-beat-clock).

## Program change in

The MIDI Prog In page in Globals lets incoming Program Change or note messages change Presets and Scenes.

- Channels 1 to 8 control Parts 1 to 8.
- Channel 16 controls Scenes.
- **NN48** maps notes starting at 48 (C4); **NN60** starts at 60 (C5).

## Per-Part MIDI

Set in [Sequence controls](/sequencing/sequence-controls/#midi):

- CC numbers for the three CC lanes.
- **SPR CH** for spreading Chord and Drum voices across channels.
- Per-Preset Bank and Program Change out.

Drum note numbers are set in the [Drum map](/parts/drum-parts/#drum-map).

## MIDI input zones

:::note[4.0 beta]
MIDI Zones are new in the MkII 4.0 beta. Release firmware can route a whole MIDI input, but can't split it by channel or note range.
:::

Zones isolate incoming MIDI by source, channel, and note range. Their settings are on Globals page 7. Zones can be used as sources in Routing, and they work with the REC modes.

## MIDI CC map

:::note[4.0 beta]
The CC map is new in the 4.0 beta, for the MkII and for the MkI (beta 2). The MkII notes don't say which page its settings are on.
:::

Maps incoming MIDI CCs to parameters on each Part. On the MkII it works on all MIDI inputs from beta 7. The current targets are the main Seq Ctl parameters: Start, Length, Dir, Reset, Rate, Mode, Oct, and Trans.

All targets are scaled: the full CC range (0 to 127) covers the parameter's full range. Behavior is undefined when modulating Rate and Rate Mode at the same time.
