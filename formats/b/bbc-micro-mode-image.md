---
id: bbc-micro-mode-image
name: "BBC Micro mode image"
also_known_as: ["BBC Micro screen dump"]
kinds: ["raster"]
extensions: ["bb0", "bb1", "bb2", "bb4", "bb5"]
mime_types: []
platforms: ["BBC Micro"]
developers: []
first_released: "1981"
date_basis: "sourced"
registry_ids:
  just_solve: "BBC Micro mode image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bbcMicro", "bbcDisplayRAM"]
opened_by: "open tool"
status: researched
needs: []
---

# BBC Micro mode image

The screen memory of a BBC Micro, a British home computer by Acorn, saved as it is.

## How to recognise it

There is no signature. The file has 20,480 bytes (modes 0, 1 and 2) or 10,240 bytes (modes 4 and 5). The digit in the extension is the mode.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.bb0` | 1981 | 640 × 256, 2 colours | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| `.bb1` | 1981 | 320 × 256, 4 colours | as above |
| `.bb2` | 1981 | 160 × 256, 8 colours and flashing ones | as above |
| `.bb4` | 1981 | 320 × 256, 2 colours | as above |
| `.bb5` | 1981 | 160 × 256, 4 colours | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain screen memory for modes 0, 1, 2, 4 and 5; the palette comes from a second file or a default |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeBb0` to `DecodeBb5`

## Samples

- [dexvert samples: bbcMicro](https://sembiance.com/fileFormatSamples/image/bbcMicro/)
- [dexvert samples: bbcDisplayRAM](https://sembiance.com/fileFormatSamples/image/bbcDisplayRAM/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. The screen is a grid of cells that are 8 lines high. The 8 bytes of a cell come one after the other, top to bottom, then the next cell to the right. In modes 0 and 4 a byte holds 8 pixels. With 4 colours it holds 4 pixels, and the two bits of a pixel are 4 places apart. In mode 2 it holds 2 pixels, and their bits alternate.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: BBC Micro](https://en.wikipedia.org/wiki/BBC_Micro) (the computer came out on 1 December 1981)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BBC_Micro_mode_image), CC0
- [recoil: `recoil.fu` line 5589](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5589)
- [dexvert: `src/format/image/bbcDisplayRAM.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/bbcDisplayRAM.js)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
