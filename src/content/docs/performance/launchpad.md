---
title: Launchpad
description: Using a Novation Launchpad as a control surface for the Vector.
sidebar:
  order: 4
---

A recent Novation Launchpad works as a ready-made control surface. Supported models are the **Launchpad X**, **Mini Mk3**, and **Pro Mk3**.

## Connecting

1. Update the Launchpad's firmware with Novation's Launchpad Connect site.
2. Connect it to the Vector's **USB A** jack.
3. After a few seconds it syncs up and shows the Session page.

The diagrams below match the Mini Mk3 and X; button labels differ slightly. On the Pro Mk3 the arrow buttons sit further over, so the Session button is in the third column instead of the fifth.

## Session page

![Launchpad Session page](../../../assets/lp-session.png)

| Row | Function |
|---|---|
| 1 | Part select |
| 2 | Per-Part REC enable |
| 3 | Part mutes |
| 4, 5 | Lane mutes for Chord and Drum Parts, four pads per Part (Parts 5 and 6 on row 4, Parts 7 and 8 on row 5) |
| 6, 7 | Scene select. Current Scene is yellow, the cued Scene is red, others purple. |
| 8 | Dashboard pages 1 to 8, or Fills (see below) |

The right column holds **Run** and **Master Rec**.

:::note[Changed in MkII 3.0.96]
Scenes 17 to 32 can be reached from the Session page, on a second sub-page. Before, only Scenes 1 to 16 could. The MkI notes don't mention this.
:::

### Button colors (MkII 4.0 beta)

In the MkII 4.0 beta, the top row and scene buttons are lavender when they can do something, another color when active, and unlit when they aren't active anywhere. A newly cued Scene's pad blinks (beta 12). In release firmware it's red without blinking.

### Lane mutes (MkII 4.0 beta)

:::note[Changed in MkII 4.0 beta]
The diagram and table above show release firmware, where each Part's mutes have a fixed place. MkII beta 12 changed this so that eight drum lanes fit.
:::

In the MkII 4.0 beta, lane mutes are laid out per Part as needed:

- One Drum Part fills a whole row with its mutes.
- One Chord Part and one Drum Part take a row each.
- If more are needed, mutes spread across two sub-pages. Use the two buttons right of the mute rows to switch.

Mutes made on the Launchpad show up in the Vector's Drum page.

### Fills

The bottom row shows Dashboard shortcuts by default. Press the button to the right of it to switch to Fills 1 to 8. To latch a Fill, hold the **Session** button and press a Fill pad.

:::note[Changed in MkI 2.9.47]
From MkI 2.9.21 until this build, the bottom row triggered Fills 1 to 8 and there was no way to latch them. Before 2.9.21 it only had Dashboard shortcuts.
:::

## Preset page

![Launchpad Preset page](../../../assets/lp-preset.png)

Presets are arranged in columns, one per Part. The active Preset is amber, other existing Presets are blue. Up and Down scroll past the first eight rows (up to six pages on the MkII). The right column selects every Preset in that row.

## Keys page

![Launchpad Keys page](../../../assets/lp-keys.png)

Two layouts for recording: a 4-octave keyboard and a fretboard. Left and right arrows switch layouts, the right column sets velocity, and Up and Down transpose. Set REC SOURCE to **USBA** to record from it.

## Edit pages

The Edit pages let you edit a Part separately from the Vector's own screen, so you can work on a drum Part on the Launchpad while editing a pitched Part on the Vector.

![Launchpad Edit navigation](../../../assets/lp-edit-nav.png)

The first Edit page is navigation: one row of pads colored to match the Parts. Press one to edit that Part. Press **Edit** again to return.

### Mono Parts

![Launchpad Mono edit page](../../../assets/lp-edit-mono.png)

- The top row picks the octave. Up and Down also change octave.
- The lower seven rows are scale degrees I to VII, bottom to top. Each column is a step.
- For a sharp or flat, hold the note's pad and press the pad above or below it.
- Notes in the current octave are green, lower octaves red, higher octaves amber.
- Left and right arrows scroll longer sequences.

### Chord Parts

Chord Parts are edited one voice at a time. The bottom four pads of the right column select the voice; the current voice is blue, others light pink. Voice 1 must be the lowest, so a note entered below it on voices 2 to 4 is moved up an octave.

### Drum Parts

![Launchpad Drum edit page](../../../assets/lp-edit-drum.png)

Shows 16 steps per page. Each lane gets two rows (steps 1 to 8, then 9 to 16), in alternating colors. Left and right arrows page through longer patterns.

:::note[Changed in MkII 4.0 beta]
MkII beta 12 supports all 8 lanes. The Up and Down buttons switch between lanes 1 to 4 and 5 to 8, and show which set you're editing. Release firmware has four lanes, which fit on one page.
:::
