# Editor notes

## Sources

- v3.0 User Guide (PDF). Images are cropped from it.
- MkI README through 2.9.102, MkII README through 3.0.103, MkII 4.0 README through beta 15.
- [five12.com/hq/Support](https://five12.com/hq/Support) for which builds are current (checked 2026-12-30).
- MkI 4.0 beta 2: no README in the project. Its MIDI CC map and TRNS Link come from [Synthtopia, 2025-12-08](https://www.synthtopia.com/content/2025/12/08/five12-releases-new-firmware-for-vector-qv-l/).

## To check on the hardware

### Shown as "Unconfirmed" on a page

1. **Preset insert** (Presets, Shortcuts). Is it Edit + Mute (guide's Shortcuts table) or Edit + Skip (guide's Tips page)?
2. **When Scenes change on the MkII** (Presets). Set a Part's Preset Sync to something other than BAR and trigger a Scene. The 3.0.12 note says each Part follows its own Preset Sync. The guide says Scenes always wait for the bar.
3. **Seq Ctl page numbers** (Sequence controls). Write down what is on each page in 3.0.103, 2.9.102, and 4.0 beta 15.
4. **Drum Map in the 4.0 beta** (Drum Parts). Does it have 8 lanes?

### Said on the page as not covered by the sources

5. **Selecting a Preset on the MkII.** Does it unmute a muted Part, as on MkI 2.9.97?
6. **Chance page order on the MkI.** Is probability first, as on the MkII?
7. **MIDI CC map in the 4.0 beta.** Which page has its settings?
8. **Globals after page 6 in the 4.0 beta.** Where did Backplane and USB Status go?
9. **8-lane drums in the 4.0 beta.** Do gate outputs, Mute Voice, Swap Voice, the drum generators, and SPR CH cover lanes 5 to 8?
10. **MkI 4.0 beta 2.** Which 4.0 features does it have besides the CC map and TRNS Link?
11. **MkI Expander on the MkII.** What didn't work before 4.0 beta 9?
12. **MkI generators EC-P, MINM, OSTN, HEVY.** Still in 2.9.102?

### Not on a page yet

13. **Velocity output range on the MkI.** The 0 to 7V figure is only in the MkII notes.
14. **DIR and RESET cues on the MkII.** 2.9.70 lists it as a known issue that they don't land in time while running. No later note says it was fixed.
15. **MkI features the MkI notes don't mention.** Templates, 2-bar Preset Sync, the MUTE target, global Part 1 sub-sequencers, and Launchpad Scenes 17 to 32 are marked MkII because only the MkII notes have them.
16. **Launchpad lane mutes in the 4.0 beta.** The notes say rows 3 and 4 in one place and rows 4 and 5 in another. The manual uses 4 and 5, which matches the guide's diagram.

## Left out

Bug fixes that don't change how the Vector is used, beta-only setup steps (initializing Fill presets), and v2.0 warranty wording that the v3.0 guide dropped (Five12 paying return shipping).
