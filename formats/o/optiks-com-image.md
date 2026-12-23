---
id: optiks-com-image
name: "OPTIKS COM image"
also_known_as: []
kinds: ["raster"]
extensions: ["com"]
mime_types: []
platforms: []
developers: []
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: "OPTIKS COM image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["optiksCOM"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# OPTIKS COM image

OPTIKS COM image refers to a self-displaying image format created by [OPTIKS](https://fileformats.archiveteam.org/wiki/OPTIKS), a graphics application by Keith P. Graham. It is in the form of a [DOS COM](https://fileformats.archiveteam.org/wiki/DOS_executable_(.com)) file. The format was new in OPTIKS v2.11 (1988-11-01).

OPTIKS usually calls the format Self Scrolling COM file or Self Displaying COM file. The generated files contain the names OPTIKS Quick View and QVIEW.

## How to recognise it

The first 22 bytes of a file are `0xe9 0x39 0x01 0x0d 0x0a`, followed by ASCII "`OPTIKS Quick View`".

Names other tools give it: `OPTIKS Quick View / Self Scrolling COM`, `deark: optiks_com`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: program versions 2.11 to 3.01 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [OPTIKS](https://fileformats.archiveteam.org/wiki/OPTIKS) (some versions; write-only)
- [deark](https://entropymine.com/deark/)

OPTIKS typically has a free and a commercial version. Some of the free versions refuse to save to COM format. The feature seems to work in at least free version 2.18b+.

## Documentation

None found yet.

## Samples

- [LOGOPCL.ZIP](http://cd.textfiles.com/carousel344/028/LOGOPCL.ZIP) (v2.11-2.15)
- [KEENALP2.ZIP](http://cd.textfiles.com/megagames1/GAMES/APOGEE/KEENALP2.ZIP)
- [Coco's Super Shareware Box - II](https://archive.org/details/coco_share2) → DOS/DPRINTER/YB551.ZIP → most .COM files
- [dexvert samples: optiksCOM](https://sembiance.com/fileFormatSamples/image/optiksCOM/)

## Original software

None recorded yet.

## Related formats

- [OPTIKS](https://fileformats.archiveteam.org/wiki/OPTIKS)
- [FMAC2COM](../f/fmac2com.md) - A format with a similar function, by the same author
- [ICE (executable compression)](https://fileformats.archiveteam.org/wiki/ICE_(executable_compression)), for other formats by the same author

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

The generated files are highly formulaic. There are at least two, probably only two, slightly different versions:
- One made by v2.11 to 2.15. Bytes `bb 00 10 b4` appear at offset 316.
- One made by v2.16(?) to 3.01. Bytes `8d 1e 70 17` appear at offset 316.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/OPTIKS_COM_image>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OPTIKS_COM_image), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
