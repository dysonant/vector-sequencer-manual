---
title: Sync
description: Internal clock, external sync modes, tap tempo, external resets, and the Backplane.
sidebar:
  order: 3
---

The Vector has a high-resolution internal clock and makes a good master clock. It can also follow MIDI or CV. Every sync source is upsampled internally to 480 PPQN, so glide, groove, and ratchets stay accurate.

Sync settings are on the first Globals page. The best external sources send both a Run signal and a 24 PPQN clock (for example, a Pamela's New Workout). A 16th-note clock with reset works but limits sequence-length flexibility.

## Sync modes

### Run & Clock at 24 PPQN (RC24)

1. Patch a Run signal to **Run** and a 24 PPQN clock to **Clock**.
2. Select **RC24**, then start from the source.

On the MkII, the Vector stops if the RC24 clock stops for one beat, and ignores tempo jumps of more than 25% per beat when calculating BPM.

:::note[Changed in MkII 3.0.96]
Before this build the Vector didn't stop on its own when the clock stopped, and sudden jumps affected the BPM reading. The MkI notes don't mention either change.
:::

### MIDI Beat Clock

1. Connect a MIDI clock source to USB A or USB B, or to the MkII Expander's mini-jack MIDI In with an adapter.
2. Select **USB-A**, **USB-B**, or **JxMID**.
3. Start from the MIDI source.

### External clock

1. Patch a 1 or 4 PPQN clock to **Clock**. Optionally patch a reset to **Reset**.
2. Choose a mode:
   - **CR/1** or **CR/4**: Reset input resets all Parts.
   - **Cr/1** or **Cr/4**: optional reset. Parts reset only if their Seq Ctl Reset is set to **EXT**.
3. Start and stop with **Run**.

### Tap tempo (MkII 4.0 beta)

New in MkII 4.0 beta 3.

- **TT/C**: like internal clock, but two successive triggers at **Clock** set a new tempo between 40 and 180 BPM. It free-runs, so it drifts from the source unless you re-sync with a reset.
- **Manual tap**: on the Globals General page in Internal or TT/C mode, tap **Cue** to set the tempo.

The Vector follows smooth tempo changes well. For random or patterned triggering, use external resets and triggers instead.

## External resets & triggers

### Resetting individual Parts

The **Reset** jack, and T1 to T3 on the MkII Expander, can reset Parts.

1. In Routing, set the jack's mode to **EXT**.
2. In the Part's Seq Ctl, set Reset to **EXT** (Reset jack) or **T1** to **T3** (Expander).

### Stepping from external triggers

1. Set the trigger jack's mode to **EXT**. On the MkII Expander use T1 to T3; on the MkI Expander, the first six.
2. In the Part's Seq Ctl, set Rate Mode to that trigger (T1, T2, ...).

The Rate setting is used to estimate gate lengths.

Rate modes **RUN**, **CLK**, and **RST** (added in MkI 2.3.5) step a sequence from the Vector's own Run, Clock, and Reset jacks.

## Five12 Backplane

The Backplane lets Five12 modules share sync and data without front-panel patching. The Globals Backplane page shows what's connected. The Vector sends clock to a QV-L over the Backplane (QV-L firmware 0.9.1 or later) and passes on incoming MIDI clock, DIN, and RC24 sync (from MkI 2.9.36).

On the Vector MkI, connect header **J28** on the Vector to **J5** on the QV-L with the 8-pin ribbon cable that comes with the QV-L, red stripe up.
