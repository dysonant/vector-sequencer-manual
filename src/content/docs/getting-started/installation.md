---
title: Installation
description: Power, connecting the Jack Expander, and current draw.
sidebar:
  order: 1
---

## Power

Take the Vector out of its anti-static bag and look at the back. The power connector is on the right side of the board, labeled **Power**. Connect a 16-pin Eurorack power cable, red stripe **down**.

## Connecting a Jack Expander

If you have a Jack Expander (MkI or MkII), connect it before mounting anything in your case.

1. Lay the Vector and the Expander face down in front of your case, with the Expander just to the left or right of the Vector.
2. Find the two 20-pin headers on the Vector labeled **J20** and **J13**. The matching headers on the Expander are **J200** and **J130**.
3. Using the two ribbon cables that come with the Expander, connect J20 to J200 and J13 to J130, red stripe **up**.

The MkII Expander uses the same physical connection as the MkI.

:::note[Mixing models]
- **MkII Expander on a Vector MkI:** needs MkI firmware 2.9.90 or later.
- **MkI Expander on a Vector MkII:** the v3.0 guide covers this pairing, and the 4.0 beta 9 notes list it as "now fully supported". They don't say what was missing before.
:::

## Mounting and current draw

Power down before adding the Vector (or Vector and Expander) to your case.

| Module | +12V | -12V |
|---|---|---|
| Vector | 140 mA | 20 mA |
| Jack Expander | 30 mA | 30 mA |

Anything plugged into the **USB A** ("to device") jack can draw extra current on +12V. Most controllers, including Launchpads, pull under 100 mA. A phone or tablet can pull up to 210 mA more.

## Calibration files

The Vector ships with calibration data for its pitch CVs on the SD card:

- `VSCAL.DAT`: the Vector.
- `EXCAL.DAT`: the Expander.

If you bought the Vector and Expander together, both files may already be loaded. If you bought an Expander separately, download its file from [vector.five12.com](https://vector.five12.com), or email Five12 for it.

See [Projects & SD card](/system/projects-sd-card/) for where these files live.
