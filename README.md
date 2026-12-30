# Vector Sequencer Manual

A reorganized manual for the Five12 Vector Sequencer (MkI and MkII). It combines the v3.0 user guide with the firmware release notes, and notes what changed between firmware versions.

Built with [Starlight](https://starlight.astro.build).

## Editing a page

Pages are text files in `src/content/docs/`, in one folder per section of the sidebar. Images are in `src/assets/`.

Open a page on GitHub, click the pencil, make the change, and commit it (GitHub's word for save). The site is rebuilt after every change to `main`.

- Link to other pages as `/section/page/`, for example `/system/routing/`.
- A page's place in the sidebar comes from `order` at the top of the file.
- Mark anything that applies only to MkI, only to MkII, or only to the 4.0 beta.
- When a feature changed, describe the current behavior, then add a `:::note[Changed in MkII 3.0.12]` block saying how it worked before.
- When Five12's documents don't show which behavior is current, say so in a `:::caution[Unconfirmed]` block and add it to `EDITOR-NOTES.md`.
