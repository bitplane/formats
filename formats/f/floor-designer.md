---
id: floor-designer
name: "Floor Designer"
also_known_as: []
kinds: ["raster"]
extensions: ["fge"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: "Floor Designer"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fge"]
opened_by: "open tool"
status: researched
needs: []
---

# Floor Designer

Floor Designer is a graphics program for the Atari 8-bit computers. Its pictures have 16 shades.

## How to recognise it

Extension `.fge`, 1,286 bytes. Files have the 6-byte header of any Atari program file.

## Versions and variants

Version 1.0 of the program is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: fge](https://sembiance.com/fileFormatSamples/image/fge/)

## Original software

- [Floor Designer 1.0](http://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Floor%20Designer), Atari 8-bit

## Related formats

None recorded yet.

## Technical specification

From RECOIL: a 6-byte header, then 1,280 bytes with 4 bits per pixel. Each pixel is drawn as a block of 4 by 4 points, in a picture of 256 by 160. No compression.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Floor_Designer>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Floor_Designer), CC0
- [recoil: `recoil.fu` line 16752](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16752)
