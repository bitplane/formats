---
id: vidig-paint
name: "Vidig Paint"
also_known_as: []
kinds: ["raster"]
extensions: ["rap"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Vidig Paint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rap"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Vidig Paint

Pictures from Vidig Paint, a paint program for the Atari 8-bit computers.

## How to recognise it

There is no signature. Files are 7,681 bytes long.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads the picture; since version 3.3.0 (August 2015) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Vidig Paint v1.1](http://gury.atari8.info/software/1647.php)

## Samples

- [dexvert samples: rap](https://sembiance.com/fileFormatSamples/image/rap/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's decoder.

- 192 lines of 40 bytes in the Atari's graphics mode 9. Each byte holds two pixels, so a line has 80 wide pixels.
- The last byte is the colour. Every pixel is one of 16 shades of it.

## Open questions and notes

- The year 1992 comes from the ArchiveTeam wiki, which does not say where it got it.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Vidig_Paint>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Vidig_Paint), CC0
- [recoil: `recoil.fu` line 16711](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16711)
- [RECOIL news](https://recoil.sourceforge.net/news.html)
