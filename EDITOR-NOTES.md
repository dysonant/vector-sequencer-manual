# Editor notes

## Sources

- v3.0 User Guide (PDF). Images are cropped from it.
- MkI README through 2.9.102, MkII README through 3.0.103, MkII 4.0 README through beta 15.
- [five12.com/hq/Support](https://five12.com/hq/Support) for which builds are current (checked 2026-12-30).
- MkI 4.0 README through beta 2, from the firmware download on that page.
- Answers from the maker, Five12 (2026-12-31). See [Answered by Five12](#answered-by-five12).

## To check on the hardware

### Shown as "Unconfirmed" on a page

1. **When Scenes change on the MkI** (Presets). Set a Part's Preset Sync to something other than BAR and trigger a Scene. Five12 says Scenes always follow each Part's Preset Sync, without naming a model. The MkI 2.9.96 note says all Scene changes wait for the next bar.
2. **Seq Ctl page numbers** (Sequence controls). Write down what is on each page in 3.0.103, 2.9.102, and 4.0 beta 15. Five12 has offered to fill these in.
3. **Drum chance ops in the 4.0 beta** (Chance operations). Which ones don't cover lanes 5 to 8? Five12 says some were missed.

### Said on the page as not covered by the sources

4. **Selecting a Preset on the MkII.** Does it unmute a muted Part, as on MkI 2.9.97?
5. **Chance page order on the MkI.** Is probability first, as on the MkII?
6. **MIDI CC map in the 4.0 beta.** Which page has its settings?
7. **Globals after page 6 in the 4.0 beta.** Where did Backplane and USB Status go?
8. **8-lane drums in the 4.0 beta.** Do gate outputs, the drum generators, and SPR CH cover lanes 5 to 8? Five12 says everything drum-related should, but these weren't checked one by one.
9. **MkI Expander on the MkII.** What didn't work before 4.0 beta 9?
10. **MkI generators EC-P, MINM, OSTN, HEVY.** Still in 2.9.102?

### Not on a page yet

11. **Velocity output range on the MkI.** The 0 to 7V figure is only in the MkII notes.
12. **DIR and RESET cues on the MkII.** 2.9.70 lists it as a known issue that they don't land in time while running. No later note says it was fixed.
13. **MkI features the MkI notes don't mention.** Templates, 2-bar Preset Sync, the MUTE target, global Part 1 sub-sequencers, and Launchpad Scenes 17 to 32 are marked MkII because only the MkII notes have them.
14. **Launchpad lane mutes in the 4.0 beta.** The notes say rows 3 and 4 in one place and rows 4 and 5 in another. The manual uses 4 and 5, which matches the guide's diagram.

## Answered by Five12

- **Drum Map in the 4.0 beta:** it covers all 8 lanes.
- **When Scenes change on the MkII:** each Part follows its own Preset Sync, including the 2-bar setting on newer builds. The 3.0.12 note is where the 2-bar setting was added.

## Left out

Bug fixes that don't change how the Vector is used, beta-only setup steps (initializing Fill presets), and v2.0 warranty wording that the v3.0 guide dropped (Five12 paying return shipping).
