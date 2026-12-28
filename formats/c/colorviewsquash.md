---
id: colorviewsquash
name: "ColorViewSquash"
also_known_as: ["CVS"]
kinds: ["raster"]
extensions: ["rgb"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Clay Halliwell"]
first_released: "<=1995"
date_basis: "sourced limit: a club magazine of February 1995 that names the program"
registry_ids:
  just_solve: "ColorViewSquash"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["colorViewSquash"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "original software"]
---

# ColorViewSquash

A colour picture format for the Atari 8-bit computers by Clay Halliwell. It shows three pictures in turn, one each for red, green and blue, so that the eye mixes them.

## How to recognise it

The files start with `RGB1`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: header RGB1 with a title, packed or not |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [New Generation Atari Magazin 4/2002](https://archive.org/details/atari_amng402), in German: says that ColorViewSquash turns three files for red, green and blue into one `.RGB` file

## Samples

- [dexvert samples: colorViewSquash](https://sembiance.com/fileFormatSamples/image/colorViewSquash/)

## Original software

None found. In December 2026 archive.org was searched for the name, also in the full texts. It is named in magazines, but the program was not found.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. After `RGB1` come the length of a title (1 byte) and the title. Then come four bytes: the graphics mode (9 or 15), the width, the height and a 1. The width is counted in dots of 4 screen points, up to 80, and the height goes up to 192. The colours follow column by column, with 4 bits each for red, green and blue, and runs of the same colour are shortened.

## Open questions and notes

- The ArchiveTeam wiki calls it a format of the Atari ST. RECOIL and TrID both treat it as one of the 8-bit computers.

## Sources

- Date: [Mid-Florida Atari Computer Club, bulletin of February 1995](https://archive.org/details/mid-florida-atari-computer-club-bulletin-vol-12-no-2-feb-1995)
- Readers: [RECOIL news](https://recoil.sourceforge.net/news.html) (read since version 1.2.0 of its forerunner FAIL, 16 December 2011)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ColorViewSquash), CC0
- [recoil: `recoil.fu` line 19582](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19582)
