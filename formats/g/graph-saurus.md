---
id: graph-saurus
name: "Graph Saurus"
also_known_as: []
kinds: ["raster"]
extensions: ["sr5", "sr7", "sr8", "srs"]
mime_types: []
platforms: ["MSX"]
developers: []
first_released: "~1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Graph Saurus"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["graphSaurus"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Graph Saurus

Graph Saurus is a paint program for the MSX2 computers. It has one format for each of the computer's graphics modes.

## How to recognise it

Uncompressed "Graph Saurus SR5" files begin with `fe 00 00 00 6a 00 00`.

Uncompressed "Graph Saurus SR7/SR8/SRS" files begin with `fe 00 00 00 d4 00 00`.

Compressed Graph Saurus files begin with `fd 00 00 ?? ?? 00 00`, though this may not be very discriminating.

Names other tools give it: `Graph Saurus bitmap`, `MSX Graph Saurus`.

## Versions and variants

| Extension | Screen mode | Source |
|---|---|---|
| `.sr5`, `.gl5` | 5 (16 colours) | RECOIL, dexvert |
| `.sr6`, `.gl6` | 6 | dexvert |
| `.sr7`, `.gl7` | 7 | dexvert |
| `.sr8`, `.gl8`, `.srs`, `.sri` | 8 (256 colours) | RECOIL, dexvert |
| `.pl5`, `.pl6`, `.pl7` | the colours for a picture | dexvert |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: screens 5 to 8, packed or not, with the colours from the second file; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [creature.pma](http://www.msxarchive.nl/pub/msx/graphics/creature.pma) ([PMA](https://fileformats.archiveteam.org/wiki/PMA) archive)
- [Xee forum thread](https://bitbucket.org/WAHa_06x36/xee/issues/310/support-for-msx-image-formats) → MSXimages.zip, MSXImages2.zip
- <http://marmsx.msxall.com/msxvw/oldmsxvw/imgs.zip>
- [dexvert samples: graphSaurus](https://sembiance.com/fileFormatSamples/image/graphSaurus/)

## Original software

None found yet.

## Related formats

- [MSX BASIC graphics](../m/msx-basic-graphics.md)

## Technical specification

From RECOIL: an `.sr` file has a 7-byte header, as in all MSX memory files, and then the screen memory. The first byte is `FE` if the file is plain and `FD` if it is packed. A `.gl8` file has only width and height (2 bytes each, little-endian) before the pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Graph_Saurus), CC0
- [recoil: `recoil.fu` line 8034](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8034)
