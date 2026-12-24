---
id: pixel-perfect
name: "Pixel Perfect"
also_known_as: []
kinds: ["raster"]
extensions: ["pp", "ppp"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "2007"
date_basis: "sourced"
registry_ids:
  just_solve: "Pixel Perfect"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pixelPerfect"]
opened_by: "open tool"
status: researched
needs: []
---

# Pixel Perfect

Pixel Perfect is a graphics program for the Commodore 64.

## How to recognise it

No signature. Packed files have `10 10 10` at offset 2. Plain files are 33,602 bytes long.

## Versions and variants

| Kind | Size |
|---|---|
| plain | 33,602 bytes |
| packed | varies |

From [RECOIL's `recoil.fu`, line 11269](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11269).

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads both kinds; no writing |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GoDot: Pixel Perfect saver](https://www.godot64.de/german/s_pixperfect.htm): the parts of plain and packed files (in German)
- [GoDot: IFLI loader](https://www.godot64.de/german/l_ifli.htm): the same, next to other programs of this kind (in German)

### More links

- [Pixel Perfect v1.1](https://csdb.dk/release/?id=57070)

## Samples

- [dexvert samples: pixelPerfect](https://sembiance.com/fileFormatSamples/image/pixelPerfect/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

A picture is made of two multicolour frames shown in turn, so that their colours mix. A plain file has 33,602 bytes:

| Offset | Memory | Content |
|---|---|---|
| 0 | | load address `00 3C` |
| 2 | `$3C00` | colour memory for both frames, 1,000 bytes |
| 1,026 | `$4000` | first frame: eight sets of screen colours, 1,024 bytes apart |
| 9,218 | `$6000` | first frame: bitmap, 8,000 bytes |
| 17,281 | `$7F7F` | background |
| 17,410 | `$8000` | second frame: eight sets of screen colours |
| 25,602 | `$A000` | second frame: bitmap, 8,000 bytes |

RECOIL moves the second frame to the right by half of a wide pixel. The value 00 of a pixel is the background, 01 the high half of the byte in the screen colours, 10 its low half, 11 the colour memory. Set n of the screen colours is for the lines whose number modulo 8 is n. The first three squares of each row can't get new colours in time; RECOIL leaves them out and shows 296 × 200 pixels.

A packed file has the load address `FC 3B`, `10 10 10` at offset 2 (the letters PPP in the computer's screen code), the mark at 5 and the data from 6 on. The mark is followed by a count that is one lower than the number of repeats, and the byte to repeat; other bytes stand for themselves. The result is a plain file from offset 2 on.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=55304>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Pixel_Perfect), CC0
- [recoil: `recoil.fu` line 11269](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11269)
- [dexvert: `src/format/image/pixelPerfect.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pixelPerfect.js)
- [GoDot: Pixel Perfect saver](https://www.godot64.de/german/s_pixperfect.htm)
- [GoDot: IFLI loader](https://www.godot64.de/german/l_ifli.htm)
- [Pixel Perfect v1.1](https://csdb.dk/release/?id=57070)
