---
id: envision
name: "Envision"
also_known_as: []
kinds: ["raster"]
extensions: ["map"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Darren Schebek"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "Envision"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["envision"]
opened_by: "open tool"
status: researched
needs: []
---

# Envision

Envision is a graphics program for the Atari 8-bit computers. Its `.map` files hold large pictures made of characters, together with the fonts.

## How to recognise it

Extension `.map`. There is no signature.

## Versions and variants

[EnvisionPC](../a/atari-8-bit-envisionpc.md), a later program for PCs, uses the same extension for files with another layout.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture, with its fonts; it also reads the files of EnvisionPC |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Envision Website](http://www.user.dccnet.com/dschebek/envision.htm) (did not answer)

## Samples

- [dexvert samples: envision](https://sembiance.com/fileFormatSamples/image/envision/)
- [AP0185 Envision Tools](https://archive.org/details/atr_AP0185-Envision-Tools), a disk with `ISLAND.MAP`, `PRYLL.MAP` and `NCC1701.MAP`. It was not opened for this page.

## Original software

- [Envision with its source code](https://archive.org/details/AtariEnvisionSourceCode) (Atari 8-bit, 1986)
- [Envision](<https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Envision>) at Atari Online, in Polish: a disk with two sides

None of them was opened for this page.

## Related formats

- [Atari 8-bit EnvisionPC](../a/atari-8-bit-envisionpc.md): files of the PC program

## Technical specification

From RECOIL's source (`DecodeEnvision`). Sizes are single bytes.

| Offset | Size | Content |
|---|---|---|
| 0 | 1 | screen mode of the Atari (ANTIC), 2 to 7, in the lower 7 bits |
| 1 | 1 | columns, less one |
| 2 | 1 | rows, less one; at most 204 rows |
| 3 | 5 | colours: PF0, PF1, PF2, PF3, background |
| 8 | columns × rows | the map, one character per byte, row by row |
| | 256 | skipped by RECOIL |
| | 204 | for each row, the number of its font |
| | 3 | the last one is the number of fonts; the other two are skipped |
| | 1,033 for each | fonts: number (1), skipped (8), letters (1,024) |

A font has 128 characters of 8 bytes. What the skipped bytes mean isn't known. How large a character is drawn in each mode is on the page of [EnvisionPC](../a/atari-8-bit-envisionpc.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Envision>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Envision), CC0
- [recoil: `recoil.fu` line 18881](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18881)
- [Envision Website](http://www.user.dccnet.com/dschebek/envision.htm)
