---
id: interlace-graphics-editor
name: "Interlace Graphics Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["ige"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "1995"
date_basis: "sourced"
registry_ids:
  just_solve: "Interlace Graphics Editor"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ige"]
opened_by: "open tool"
status: researched
needs: []
---

# Interlace Graphics Editor

Interlace Graphics Editor is a graphics program for the Atari line of computers.

## How to recognise it

Extension `.ige`. Files are exactly 6,160 bytes long and begin with `FF FF F6 A3 FF BB FF 5F` (RECOIL).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: ige](https://sembiance.com/fileFormatSamples/image/ige/)

## Original software

- [Interlace Graphics Editor 1.0 and 1.31](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Interlace%20Graphics%20Editor#Interlace%20Graphics%20Editor), Atari 8-bit

## Related formats

None recorded yet.

## Technical specification

From RECOIL: 4 colours for each of two pictures, from offset 8. The pictures start at offsets 16 and 3,088 and are shown in turn. Each is 256 by 96 pixels on screen, with 4 colours.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Interlace_Graphics_Editor>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Interlace_Graphics_Editor), CC0
- [recoil: `recoil.fu` line 17506](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17506)
