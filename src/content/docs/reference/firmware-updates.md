---
title: Firmware updates
description: How to update the Vector MkI and MkII firmware.
sidebar:
  order: 2
---

Get release and beta firmware from [five12.com/hq/Support](https://five12.com/hq/Support). These were the builds on that page on December 30, 2026:

| Model | Release | Beta | Firmware file |
|---|---|---|---|
| Vector MkI | 2.9.102 | 4.0 beta 2 | `VECTOR.BIN` |
| Vector MkII | 3.0.103 | 4.0 beta 15 | `VECTOR2.BIN` |

## Check your version

Press **Global**. The version is at the top left of the second OLED on the first page.

If you downloaded for a MkI and got `VECTOR2.BIN`, you have the MkII firmware. Go back to the [support page](https://five12.com/hq/Support) for the MkI version.

## Steps

1. Download and unzip the firmware (`VECTOR-FW-X.X.X.zip`). It contains a README and the `.BIN` file. Don't double-click the `.BIN` file; your computer may try to decompress it into something useless.
2. Hold **Shift** while powering up to enter Disk Mode.
3. Connect the Vector to your computer with a USB A-to-B cable. The SD card mounts after a few seconds.
4. Copy the `.BIN` file to the root of the card, replacing any existing one. Make sure the filename is exactly right.
5. Back up the `PROJECT` folder while you're there.
6. Eject the card and power off your case.
7. Hold **Rec** while powering up.
8. Press **Next** to load the firmware. It takes about 20 seconds.
9. Check the version on the first Globals page, top-left of the second OLED.

:::caution[Beta firmware]
Back up your Projects before installing a beta, and don't use one for a gig until you've tested your set thoroughly.
:::

## Optional files

`TUNING-INFO.txt`, included with 3.x firmware, documents the built-in tunings.
