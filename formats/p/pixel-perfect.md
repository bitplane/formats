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

### More links

- [Pixel Perfect v1.1](https://csdb.dk/release/?id=57070)

## Samples

- [dexvert samples: pixelPerfect](https://sembiance.com/fileFormatSamples/image/pixelPerfect/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

A Commodore 64 picture made of two multicolour frames shown in turn, so their colours mix. Each frame has its own bitmap, at 0x2402 and 0x6402, and its own colours for every line, at 0x402 and 0x4402. Colour memory at offset 2 is shared, and the background colour is at 0x4381. Packed files give the escape byte at offset 5 and run-length coded data from offset 6.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=55304>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Pixel_Perfect), CC0
- [recoil: `recoil.fu` line 11269](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11269)
- [dexvert: `src/format/image/pixelPerfect.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pixelPerfect.js)
