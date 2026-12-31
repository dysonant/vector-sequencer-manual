---
title: Presets, Playlists & Scenes
description: Storing variations per Part, chaining them, and arranging with Scenes.
sidebar:
  order: 1
---

## Presets

Each Part has its own Presets: up to 44 on the MkII, depending on the Part's maximum length. The MkI has fewer. Press **Preset** to see them in a grid. Empty Presets show "..", others show their name.

- Select a Preset on the current row with the white keys.
- Change rows with encoder 9.
- **Shift + Preset** duplicates the current Preset into an empty slot.
- **Shift + Clear** empties a Preset.

Preset changes happen on the next bar by default. Change this with **Preset Sync** in [Sequence controls](/sequencing/sequence-controls/#presets-and-display). Selecting an empty Preset marks it as used.

:::note[Changed in MkII 4.0 beta]
From MkII beta 12, an empty Preset stays marked empty until you edit something in it, which keeps the Preset grid clean. This applies to the Vector and the Launchpad.
:::

:::note[Changed in MkI 2.9.97]
On the MkI, selecting a Preset unmutes its Part if it was muted. Before this build the Part stayed muted. The MkII notes don't say which way the MkII works.
:::

### Copy, paste, and insert

| Combo | Action |
|---|---|
| **Edit + Select** | Copy the current Preset. |
| **Edit + Skip** | Paste into the Preset you've moved to with the white keys. |
| **Edit + Mute** | Insert: duplicate the current Preset into the next slot and push the rest down. |

The panel shows these too: Paste, Insert, and Copy are printed next to Skip, Mute, and Select. The Tips page of the v3.0 guide gives Edit + Skip for insert, which doesn't match the panel.

You can paste between Parts if both have the same type (Mono, Chord, Drum) and the same maximum length.

## Playlists

To edit a Preset's name and Playlist settings, press **Preset**, then **Prev** or **Edit**. Prev / Next move between Preset Edit, Preset, and Scene pages.

Each Preset can:

- Play forever (default).
- Play for *x* beats or bars, then go to a later Preset.
- Play for *x* beats or bars, then go to an earlier Preset and repeat *y* times.

Use encoders 4 to 8 for Playlist settings. The master on/off for all Playlists is on the first Globals page.

## Scenes

A Scene stores which Preset each of the eight Parts plays.

- Encoders 1 to 8 set each Part's Preset in the current Scene. Dial all the way left for a rest (that Part plays nothing in this Scene).
- Encoder 9 moves between Scenes.
- **Cue** or pushing encoder 9 triggers the selected Scene. You can re-cue the current Scene, which is handy after changing Presets by hand.

Changing a Preset in a Scene doesn't trigger it; re-trigger the Scene. Changing Presets elsewhere (Preset page, Launchpad, MIDI Program Change) doesn't change the Scene.

:::note[Changed in MkI 2.9.8 and 2.9.32]
- **Before 2.9.8,** changing a Preset elsewhere also changed it in the current Scene, and you couldn't re-cue the current Scene.
- **Before 2.9.32,** changing a Preset in a Scene switched the Part to it right away.
:::

### When Scenes change

- **MkII:** each Part follows its own [Preset Sync](/sequencing/sequence-controls/#presets-and-display) setting, because triggering a Scene just triggers a Preset on each affected Part. That includes the 2-bar setting, from MkII 3.0.12. Preset Sync is BAR by default, so Scenes change on the next bar unless you change it. Parts with different settings can change at different times.
- **MkI:** every Scene change lands on the next bar, according to the 2.9.96 release note.

:::note[Changed in MkI 2.9.96]
On the MkI, Scene changes weren't all held to the next bar before this build.
:::

:::note[Different in the v3.0 guide]
The guide says Scene changes always wait for the bar. On the MkII that's only true for Parts with Preset Sync set to BAR.
:::

:::caution[Unconfirmed]
Five12 says Scenes always follow each Part's Preset Sync, but didn't say whether that includes the MkI, where the 2.9.96 release note says otherwise.
:::

**Edit + Select** copies a Scene and **Edit + Skip** pastes it. **Edit + Skip** can also insert a blank Scene.

### What happens on stop

The **ON STOP** setting in Globals decides what Presets do when the transport stops: leave them as they are, load Scene 1, or set every Part to Preset 1.

## Changing Presets and Scenes over MIDI

See [MIDI](/system/midi/#program-change-in).
