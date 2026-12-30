---
title: Chord Parts
description: Built-in and custom chords, and routing chord voices.
sidebar:
  order: 2
---

Parts 5 to 8 can be four-voice Chord Parts.

## Making a Chord Part

1. Press **Global**, then **Next** to the **PARTS** page.
2. Turn encoder 1 to Part 5 or higher.
3. Turn encoder 6 to **CHORD**.
4. Press **Shift + Clear**, then **Next** to confirm. All data in that Part is erased.

## Editing chords

Every edit page works like a Mono Part except **Pitch**. Each step shows a base note plus either a superscript chord type (built-in chord) or three semitone offsets (custom chord).

A small vertical gray cursor sits next to one editable value. Turn encoder 9 to move it, then use the eight encoders to edit. Push encoder 9 to switch to selection mode and edit all steps.

### Built-in chords

The base note is always the lowest note. The default is unison (one note). Move the cursor right of the base note and turn to choose:

- **Dyads**: 1 to 12 semitones.
- **Triads**: M (major), m (minor), A (augmented), D (diminished), S2 (sus2), S4 (sus4).
- **Sevenths**: M7 (major 7th), D7 (dominant 7th), m7 (minor 7th), h7 (half-diminished), d7 (fully diminished).

### Custom chords

Hold **Edit** and push a step's encoder to convert it to a custom chord, or push encoder 9 to convert all steps. Repeat to go back.

A custom chord has up to three semitone offsets. Offsets can be negative and go up to 60 semitones. Offsets above an octave show small arrows.

[Step recording](/sequencing/recording/) is a quick way to enter custom chords.

## CV outputs

1. Press **Global**, then **Next** twice to **ROUTE**.
2. Scroll with encoder 9 to a CV OUT page.
3. Turn an output's encoder to pick the Part, then hold **Shift** and turn to pick the voice.

Voice 1 is the base note. Up to three more voices are produced depending on the chord.

## MIDI outputs

On a MIDI output's Routing page, turn any encoder to select the Part. To send each voice on its own channel, turn on **SPR CH** in [Sequence controls](/sequencing/sequence-controls/#midi).
