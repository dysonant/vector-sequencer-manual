---
title: Projects & SD card
description: Saving, loading, templates, Disk Mode, and SD card care.
sidebar:
  order: 5
---

Projects are stored on the microSD card on the back of the Vector. By default, the last Project loads at power-up and the Project auto-saves every time the transport stops. Change either in [Globals](/system/globals/#misc-settings).

The SD card icon near the top-center of the second OLED shows a dot when there are unsaved changes and a solid rectangle when saved.

## Save

1. Press **Shift + Part**.
2. Edit the name (up to 7 characters) with encoders 1 to 7.
3. Press **Next**.

Renaming to an existing Project's name shows an overwrite warning.

## Load and new

1. Press **Shift + Global**.
2. Choose a Project with encoder 9, or **New Project** (a name is generated automatically).
3. Press **Next**.

You can load and save while the sequencer runs, though switching Projects isn't seamless.

:::note[Changed in MkI 2.9.7]
Before this build, loading or saving was likely to glitch a running sequence.
:::

## Templates

:::note[MkII only]
Templates were added in MkII 3.0.12. The MkI notes don't mention them. In older firmware, a Project named TEMPL loads like any other.
:::

Any Project whose name starts with **TEMPL** is a template. Loading it gives it a new name (such as PROJ00X) so the template stays untouched. That leaves two characters to name templates, for example TEMPL_1 or TEMPLXX.

- To make a template, save a Project with a name starting TEMPL.
- To edit a template itself, hold **Edit** while pressing **Next** to load it.

## Files on the card

Each Project has its own folder, with the latest save and several backups.

| Extension | Meaning |
|---|---|
| `.VSM` | Manual save |
| `.VSA` | Autosave |

Inside the `F12_VS` folder you'll find `PROJECT`, `PREFS`, and the calibration files `VSCAL.DAT` (Vector) and `EXCAL.DAT` (Expander).

## MkI Projects on a MkII

Copy MkI Projects to the MkII's SD card and load them normally. This needs MkII 2.9.70 or later, and 3.0.3 or later to bring Scene data across.

:::caution
Conversion is one-way. Once a Project is in MkII format, it can't go back to MkI.
:::

## Disk Mode

Disk Mode mounts the SD card on a computer (Mac, Windows, Linux) for backups, calibration files, and firmware.

1. Connect the Vector's **USB B** to your computer with a USB A-to-B ("printer") cable.
2. Hold **Shift** while powering up. Both OLEDs show "Disk Mode".
3. After a few seconds, the card mounts.

**Warm reboot:** hold encoder 9 for five seconds to restart, which gets you into and out of Disk Mode without power-cycling your case.

### Speeding up Disk Mode on macOS

Disk Mode is slow partly because the Vector's CPU sits between the computer and the card, and partly because macOS indexes the card, which especially slows ejecting. A file named `.metadata_never_index` on the card stops the indexing.

1. Mount the card and select it in the Finder.
2. Press **Shift + Command + .** to show hidden files.
3. Create any file on the card with TextEdit, then quit TextEdit.
4. In the Finder, rename it to exactly `.metadata_never_index`, with no extension. Click through both warnings (OK, then Remove).
5. Press **Shift + Command + .** again to hide hidden files.

## SD cards

The Vector comes with a tested card. SanDisk and Transcend cards from 8 to 32 GB are recommended.
