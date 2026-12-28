---
id: star-painter
name: "Star Painter"
also_known_as: []
kinds: ["raster"]
extensions: ["gr", "cs", "zs"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "<=1986"
date_basis: "sourced limit: a list of programs in a magazine of July 1986 names it"
registry_ids:
  just_solve: "Star Painter"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["starPainter"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Star Painter

Star Painter is a graphics program created for the C64.

## How to recognise it

A `.gr` or `.cs` file has no signature. Its size must match the width and height in its first two bytes.

## Versions and variants

| Extension | What it holds | Source |
|---|---|---|
| `.gr` | a picture, at most 80 × 89 squares | RECOIL, GoDot |
| `.cs` | a construction set, 32 × 21 squares | RECOIL, GoDot |
| `.zs` | a font; always 1,026 bytes, starts with `B0 F0` | RECOIL |
| none | a plain bitmap; load address `$2000`, or `$E000` for the program's own kind | GoDot |

There are versions of the program for the C64 and the C128. The one for the C128 can hold pictures of up to 640 × 712 pixels.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | reads pictures and fonts; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Star Painter](https://csdb.dk/release/?id=173978)

## Documentation

- [GoDot: Starpainter loader](https://www.godot64.de/german/l_starp.htm): the parts of the files and the largest sizes, for the C64 and C128 versions (in German)

## Samples

- [dexvert samples: starPainter](https://sembiance.com/fileFormatSamples/image/starPainter/)

## Original software

Not found. The program was looked for by name in the titles and the full text of archive.org. That found no other copy than the one the ArchiveTeam wiki names (see above).

## Related formats

None known.

## Technical specification

A `.gr` or `.cs` file has no load address. The first byte is the width and the second the height, both in units of 8 pixels. The bitmap follows from offset 2, one bit for each pixel, square by square: 8 bytes from top to bottom for each. Nothing is packed. From [RECOIL's `recoil.fu`, line 10686](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10686).

A font has 113 characters of 9 bytes each, from offset 2. RECOIL shows the last 8 bytes of each as 8 rows of 8 pixels; it skips the first byte, whose meaning isn't known, and the 7 bytes that are left at the end of the file. From [RECOIL's `recoil.fu`, line 10484](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10484).

## Open questions and notes

- A Polish review of 1991 names Sybex as the publisher.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Star_Painter), CC0
- [dexvert: `src/format/image/starPainter.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/starPainter.js)
- [recoil: `recoil.fu` line 10686](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10686)
- [GoDot: Starpainter loader](https://www.godot64.de/german/l_starp.htm)
- Date: [ASM, July 1986](https://archive.org/details/asm_magazine-1986-07), with the program in a list
- Publisher: [Bajtek, October 1991](https://archive.org/details/bajtek199110), in Polish
