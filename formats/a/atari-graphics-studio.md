---
id: atari-graphics-studio
name: "Atari Graphics Studio"
also_known_as: ["AGS"]
kinds: ["raster"]
extensions: ["ags"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["MadTeam"]
first_released: "?2005"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Atari Graphics Studio"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ags"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Atari Graphics Studio

Pictures from Atari Graphics Studio, a program by MadTeam for making pictures for Atari 8-bit computers.

## How to recognise it

The file starts with the letters `AGS`. The extension is `.ags`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: header AGS and two picture modes; any other mode is refused |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Atari Graphics Studio](http://g2f.atari8.info/)

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAgs`

## Samples

- [dexvert samples: ags](https://sembiance.com/fileFormatSamples/image/ags/)

## Original software

- [Atari Graphics Studio](https://g2f.atari8.info/), offered by its maker

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. Numbers are little-endian.

| Offset | Size | Content |
|---|---|---|
| 0 | 3 | `AGS` |
| 3 | 1 | kind of picture; RECOIL knows `0B` and `13` |
| 4 | 1 | bytes in a row |
| 5 | 2 | number of rows |
| 7 | 8 | colours, two sets of four |
| 16 | | the picture, in two parts of the same size |

Kind `0B` has two pictures of 4 colours each, whose rows take turns. Their colours are at 7 and at 11: three colours and then the background. Byte 15 is not used. Kind `13` has 16 shades, 4 bits per pixel, and every row is 4 lines high; RECOIL shows only the first of its two parts.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Atari_Graphics_Studio), CC0
- [recoil: `recoil.fu` line 17943](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17943)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAgs`
- [Atari Graphics Studio](https://g2f.atari8.info/)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Atari Graphics Studio bitmap`
