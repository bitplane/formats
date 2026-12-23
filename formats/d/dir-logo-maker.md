---
id: dir-logo-maker
name: "Dir Logo Maker"
also_known_as: []
kinds: ["raster"]
extensions: ["dlm"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["KWAS"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Dir Logo Maker"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dlm"]
opened_by: "open tool"
status: researched
needs: []
---

# Dir Logo Maker

Dir Logo Maker is a graphics program for Atari 8-bit computers. Its files hold a small picture made of 11 by 16 text characters.

## How to recognise it

Files are exactly 256 bytes long and start with the ASCII character 'B'

Names other tools give it: `Dir Logo Maker bitmap`.

## Versions and variants

Only version 1.0 of the program was found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 11 by 16 characters in the standard Atari font; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Dir Logo Maker v1.0](http://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Dir%20Logo%20Maker)

## Samples

- [dexvert samples: dlm](https://sembiance.com/fileFormatSamples/image/dlm/)

## Original software

- [Dir Logo Maker 1.0](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Dir%20Logo%20Maker), credited to KWAS, on AtariOnline

## Related formats

None recorded yet.

## Technical specification

From RECOIL: sixteen records of 16 bytes, one for each row. The 11 characters start at the sixth byte of each record; the first five bytes are not used for the picture.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Dir_Logo_Maker>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Dir_Logo_Maker), CC0
- [recoil: `recoil.fu` line 18593](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18593)
- [AtariOnline](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Dir%20Logo%20Maker)
