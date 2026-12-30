---
title: Globals
description: Tempo, sync, key, and the general settings pages.
sidebar:
  order: 1
---

Press **Global**. There are three sections: **GENERL**, **PARTS**, and **ROUTE**. Prev / Next move between sections, encoder 9 moves through pages in a section, and pressing Global repeatedly cycles through all pages.

This page covers GENERL. See [Parts](/parts/parts/#part-setup) and [Routing](/system/routing/) for the other two.

## General pages

| Page | Contents |
|---|---|
| **1: Tempo, Sync, Key** | Tempo (up to 240 BPM in the MkII 4.0 beta), swing, sync mode, global key and scale, and the Preset Playlist master switch. The firmware version is shown top-left of the second OLED. See [Sync](/system/sync/). |
| **2: Fills** | Fill Preset editing. See [Fills](/performance/fills/). |
| **3: Tuning** | Load up to two MTS tunings from the SD card. See [Tunings](/sequencing/keys-scales-tunings/#tunings). |
| **4: Misc** | See below. |
| **5: MIDI Sync Out** | MIDI Clock on or off for all MIDI outputs. |
| **6: MIDI Prog In** | See [MIDI](/system/midi/#program-change-in). |
| **7: Backplane** | Modules connected over the Five12 Backplane, such as a QV-L. See [Sync](/system/sync/#five12-backplane). |
| **8: USB Status** | Connection status for both USB ports. If a MIDI device acts strangely, check it's identified correctly here. Connect iOS devices with Apple's Camera Adapter. |

:::note[Changed in MkII 4.0 beta]
MIDI Input Zones settings are on page 7 in the MkII 4.0 beta. In release firmware page 7 is Backplane. The notes don't say where Backplane and USB Status went, so look for them with encoder 9.

The MkII 4.0 beta also raised the maximum tempo to 240 BPM (MkII beta 3). The sources don't give the earlier maximum.
:::

Sync mode is a cue setting: turn to choose, push to apply.

:::note[Changed in MkI 2.9.32 and MkII 3.0.12]
- **MkI 2.9.32:** Sync mode became a cue setting. Before, turning the encoder changed it directly.
- **MkII 3.0.12:** Changing sync mode no longer changes your Run, Clock, and Reset routing settings. Before, it did.
:::

## Misc settings

| Setting | Options |
|---|---|
| **AUTO LD** | Load the previous Project on power-up. Hold **Prev** at power-up to skip it once (added in MkI 2.9.35). |
| **AUTO SV** | Save the Project every time the transport stops. |
| **ENC SW** | What pushing an encoder does: NORM (follow skip/mute/select), GATE (gate on/off), SKIP, MUTE, SELECT, PART (select Part), or OFF. |
| **FOLLOW** | Auto-scroll pages as the sequence plays. |
| **SLEEP** | Minutes before the OLEDs sleep. **5-NR** sleeps after 5 minutes only when stopped. |
| **ON STOP** | What Presets do when stopped: AS-IS, SCENE1 (Scene 1's Presets), or SCN+PST1 (every Part to Preset 1). |
| **CLEAR** | The full-clear combo: SH+W8 (Shift + white key 8, default) or S+E+W8 (Shift + Edit + white key 8). |
| **SUBMEM** | Remember the last sub-page per edit button: off, always, or 1 to 5 minutes. |
