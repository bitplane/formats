---
id: shp-loadstar
name: "SHP (Loadstar)"
also_known_as: []
kinds: ["raster"]
extensions: ["shp"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Loadstar"]
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "SHP (Loadstar)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["loadstarSHP"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# SHP (Loadstar)

SHP (aka Shape) is a graphic file format that was used on Commodore 64 [LOADSTAR](https://fileformats.archiveteam.org/wiki/Loadstar) disks. Over 1,300 images were distributed in this format on LOADSTAR. This format is also used as the image format for DotBASIC+ programs. It supports both multi-color and hi-res images.

## How to recognise it

No fixed signature. The third byte tells the kinds apart; see below. dexvert notes that TrID tends to call these files Interpaint bitmaps.

## Versions and variants

| Third byte | Picture |
|---|---|
| `00` | multicolour, 320x200 |
| `80` | hi-res, 320x200 |
| `A7` | hi-res, 312x200 |
| `A8` | hi-res, 320 wide, height in the file |
| `E8` | multicolour, 320x200 |

From RECOIL's source.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads the kinds in the table; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [STB Clone+ 1.1 (Commodore 64)](https://archive.org/details/Loadstar_Issue_128_199x_Softdisk_Side_C)
- [STB Clone Print 2.0 (Commodore 64)](https://archive.org/details/Loadstar_Issue_160_199x_Softdisk_Side_C)

## Documentation

### More links

- <https://thec64community.online/thread/287/loadstar-diskmag-works-c64mini>

## Samples

- [dexvert samples: loadstarSHP](https://sembiance.com/fileFormatSamples/image/loadstarSHP/)

## Original software

None recorded yet.

## Related formats

- [KoalaPainter](../k/koalapainter.md): the multicolour kind unpacks to the same layout

## Technical specification

Run-length coding. The header names one byte value as a marker. The marker is followed by a count, where 0 means 256, and the byte to repeat. The bitmap comes first and then the colours. From [RECOIL's `recoil.fu`, line 10959](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10959).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/SHP_(Loadstar)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SHP_(Loadstar)), CC0
- [recoil: `recoil.fu` line 10959](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10959)
