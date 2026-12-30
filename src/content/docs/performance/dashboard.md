---
title: Dashboard
description: Edit one parameter across all eight Parts at once.
sidebar:
  order: 2
---

Seq Ctl edits eight parameters for one Part. The Dashboard flips that around: one parameter across all eight Parts, which makes it fast to change things during recording or a performance.

## Getting there

Press **Part**, then **Next**. The second OLED shows **D-BRD** top-left, the first OLED shows the parameter being edited, and each encoder shows a Part name and its value.

## Pages

Turn encoder 9 to change the parameter, or press a white key to jump to one. The white keys follow the Seq Ctl order: START, LEN, DIR, RESET, RATE, MODE, OCT, TRANS.

Three more parameters exist only on the Dashboard. Reach them with encoder 9 or **Next**:

| Parameter | What it does |
|---|---|
| **GATE SCL** | Scales every gate value in the Part. |
| **VEL SCL** | Scales every velocity value in the Part. |
| **CHAN SCL** | Scales the probability of every chance op in the Part. |

These scale every step in that Part.

## Custom pages

:::note[Changed in MkII 4.0 beta]
The MkII 4.0 beta (beta 13-15) adds two pages, **CUSTOM1** and **CUSTOM2**, before all the others, so they're what you see first when you enter the Dashboard. In release firmware there are no custom pages, and the Dashboard starts with START.
:::

On the custom pages, each encoder can point at any Part and parameter:

- **Shift + Edit + turn**: change that encoder's Part.
- **Edit + turn**: change that encoder's parameter.

For now, the available parameters are the eight from the main Seq Ctl page.

Encoder 9 still scrolls through pages. **Prev / Next** jump between three sections: Custom, SEQ CTL, and Scaling. Release firmware has only the last two.

## Launchpad

The bottom row of the Launchpad's Session page jumps to the first eight Dashboard pages. See [Launchpad](/performance/launchpad/#session-page).
