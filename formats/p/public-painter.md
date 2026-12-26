---
id: public-painter
name: "Public Painter"
also_known_as: []
kinds: ["raster"]
extensions: ["cmp"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Hans-Joachim Berndt"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Public Painter"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["publicPainter"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# Public Painter

Public Painter is a graphics program for the Atari line of home computers.

## How to recognise it

No signature.

## Versions and variants

No versions of the format are recorded. The ST-Magazin of July 1992 names version 2.0 of the program.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The layout below comes from RECOIL.

- <https://www.atariuptodate.de/en/567/public-painter>
- [Atari-Forum Wiki: Public Painter](https://temlib.org/AtariForumWiki/index.php/Public_Painter_file_format): the header and a short unpacker by Lonny Pursell

## Samples

- [dexvert samples: publicPainter](https://sembiance.com/fileFormatSamples/image/publicPainter/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The first byte is a marker. The second gives the height: 0 for 640x400, 200 for 640x800. The rest is a black and white picture, run-length coded: the marker is followed by a count less one and the byte to repeat. Any other byte stands for itself. From [RECOIL's `recoil.fu`, line 12467](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12467).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Public_Painter>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Public_Painter), CC0
- [recoil: `recoil.fu` line 12467](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12467)
- <https://www.atariuptodate.de/en/567/public-painter>
- [Atari-Forum Wiki: Public Painter](https://temlib.org/AtariForumWiki/index.php/Public_Painter_file_format)
