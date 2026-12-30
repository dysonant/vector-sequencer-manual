---
title: Five12 Vector Sequencer
description: A reorganized user manual for the Five12 Vector Sequencer MkI and MkII.
sidebar:
  label: Overview
  order: 0
---

The Vector Sequencer is a digital sequencer in Eurorack format. It runs eight independent Parts, each of which can be a monophonic, chord, or drum sequence. Every Part has two sub-sequencers for internal modulation, per-step chance operations, and a bank of Presets with a playlist. The Vector has both MIDI and CV connections, and the optional Jack Expander adds more analog voices, trigger outputs, and MIDI In and Out.

This manual covers the Vector MkI and MkII and both Jack Expanders. It combines the v3.0 User Guide with the firmware release notes through 4.0 beta (MkI beta 2, MkII beta 15). Features that only exist on one model or in newer firmware are marked where they appear.

![How a Vector project is structured](../../assets/project-structure.png)

## How it fits together

- **Project**: everything you're working on. Projects live on the microSD card.
- **Globals**: tempo, key, scale, sync, and output routing for the whole Project.
- **Parts**: eight per Project. They share a tempo and start and stop together, but each has its own rate, length, direction, and so on.
- **Presets**: up to 44 per Part, depending on the Part's maximum sequence length. Each Preset holds a note sequence (16, 32, or 64 steps), two sub-sequences, and external modulation settings.
- **Preset Playlist**: per-Part chaining of Presets.
- **Scenes**: snapshots of which Preset each Part is playing, for arranging and performing.

## Firmware versions in this manual

| Model | Current release | Current beta |
|---|---|---|
| Vector MkI | 2.9.102 | 4.0 beta 2 |
| Vector MkII | 3.0.103 | 4.0 beta 15 |

- The main text describes the current release. Anything that needs the beta is marked **4.0 beta**. The MkI beta has only [some of the MkII beta's features](/reference/mki-vs-mkii/#features-in-the-40-beta).
- Where a feature changed, a **Changed in** note says how it used to work and which build changed it. If your Vector doesn't match the text, check those notes, then your [firmware version](/reference/firmware-updates/#check-your-version).
- The MkI and MkII are numbered separately, so MkI 2.9.90 and MkII 2.9.70 aren't steps in one sequence. Build numbers here always say which model they belong to.
- Where Five12's documents disagree and don't show which is current, the page says so in an **Unconfirmed** note.

## Where to start

- New to the Vector: [Installation](/getting-started/installation/), then [Your first sequence](/getting-started/first-sequence/).
- Looking for a button combo: [Shortcuts](/reference/shortcuts/).
- Updating firmware: [Firmware updates](/reference/firmware-updates/).
