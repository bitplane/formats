---
id: technicolor-dream
name: "Technicolor Dream"
also_known_as: []
kinds: ["raster"]
extensions: ["lum", "col"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "Technicolor Dream"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["technicolorDream"]
opened_by: "open tool"
status: researched
needs: []
---

# Technicolor Dream

Technicolor Dream is a raster graphics program for Atari 8-bit computers. Its native 256-color image format consists of a pair of files: .lum and .col.

In the absence of a .col file, a .lum file could be displayed as 16-color grayscale.

## How to recognise it

.lum files begin with byte 04.

Both .lum and .col files appear to be exactly 4766 bytes long.

## Versions and variants

Only one version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Rest7 Online Image Converter](https://web.archive.org/web/20151120235307/http://imageconverter.rest7.com/) (archived copy)

## Documentation

The layout comes from RECOIL.

## Samples

- [dexvert samples: technicolorDream](https://sembiance.com/fileFormatSamples/image/technicolorDream/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Both files have 6 bytes of header and then 4 bits for each pixel, 80 pixels wide and 119 lines high. The `.lum` file gives the brightness and the `.col` file the colour. The Atari shows them as lines in turn. From [RECOIL's `recoil.fu`, line 17657](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17657).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Technicolor_Dream>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Technicolor_Dream), CC0
- [recoil: `recoil.fu` line 17657](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17657)
