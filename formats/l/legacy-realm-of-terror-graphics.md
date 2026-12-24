---
id: legacy-realm-of-terror-graphics
name: "The Legacy: Realm of Terror graphics (MCC)"
also_known_as: ["MCC"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["mcc"]
mime_types: []
platforms: ["DOS"]
developers: ["Magnetic Scrolls", "MicroProse"]
first_released: "<=1992"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# The Legacy: Realm of Terror graphics (MCC)

Sprites and fonts of The Legacy: Realm of Terror (1992) by Magnetic Scrolls, sold by MicroProse. The sprites are in one file and their names in another. Six font files hold letters with one bit per pixel.

## How to recognise it

There are no marks. The files `MCC` and `WMCC.MCC` belong together. The fonts are `TMB10`, `TMB12`, `TMR10`, `TMR12`, `TMR14` and `HVR08`, without an ending.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [mpskit](https://github.com/institution/mpskit) | converts sprites of 4 bits per pixel to PNG and back, and fonts to text |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- mpskit: [`mcc.py`](https://github.com/institution/mpskit/blob/8c30544b51d1b4ab68f3a465784239c24b660e24/mcc.py) for sprites and [`lff.py`](https://github.com/institution/mpskit/blob/8c30544b51d1b4ab68f3a465784239c24b660e24/lff.py) for fonts

## Samples

None recorded yet.

## Original software

The Legacy: Realm of Terror, for MS-DOS.

## Related formats

- [MADS engine graphics (MADSPACK)](../m/mads-engine-graphics.md)

## Technical specification

All numbers are little-endian.

### Names (`MCC`)

30 characters and a line end of 2 bytes for each sprite. Byte 255 ends the list.

### Sprites (`WMCC.MCC`)

A table of 32-bit places, one for each name. Each leads to a header of 16 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of the pixels |
| 4 | 2 | not explained |
| 6 | 2 | width |
| 8 | 2 | height |
| 10 | 2 | bits per pixel, 4 or 8 |
| 12 | 4 | not explained |

At the place of the pixels 2 bytes are skipped. With 4 bits per pixel the left pixel is in the high half, and each row is filled up to a whole byte. The palette isn't in the file; mpskit has 16 colours of its own for it.

### Fonts

Headers of 16 bytes start at 70, one for each of the characters 32 to 225. The pixels start at 3,174.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | left edge |
| 2 | 2 | right edge |
| 4 | 2 | step to the next letter |
| 6 | 2 | height above the base line |
| 8 | 2 | depth below the base line |
| 10 | 2 | segment |
| 12 | 2 | place of the pixels, counted from 3,174 |
| 14 | 1 | flags |
| 15 | 1 | 0 |

One bit per pixel, highest bit at the left, rows filled up to whole bytes.

## Open questions and notes

- mpskit doesn't read sprites with 8 bits per pixel.
- The first 70 bytes of a font aren't explained.

## Sources

- <https://en.wikipedia.org/wiki/The_Legacy:_Realm_of_Terror>
- [`mcc.py`](https://github.com/institution/mpskit/blob/8c30544b51d1b4ab68f3a465784239c24b660e24/mcc.py)
- [`lff.py`](https://github.com/institution/mpskit/blob/8c30544b51d1b4ab68f3a465784239c24b660e24/lff.py)
