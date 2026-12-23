---
id: optiks-com-image
name: "OPTIKS COM image"
also_known_as: []
kinds: ["raster"]
extensions: ["com"]
mime_types: []
platforms: ["DOS"]
developers: ["Keith P. Graham"]
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: "OPTIKS COM image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["optiksCOM"]
opened_by: "open tool"
status: researched
needs: []
---

# OPTIKS COM image

A program that shows a picture when it is run under DOS. It was made by OPTIKS, a graphics program by Keith P. Graham, from version 2.11 (1 November 1988). OPTIKS calls it a self scrolling or self displaying COM file.

## How to recognise it

Begins with `E9 39 01 0D 0A` and the text `OPTIKS Quick View`. The extension is `.com`.

Names other tools give it: `OPTIKS Quick View / Self Scrolling COM`, `deark: optiks_com`.

## Versions and variants

| Made by OPTIKS | Bytes at offset 316 | Picture begins at | Source |
|---|---|---|---|
| 2.11 to 2.15 | `BB 00 10 B4` | 5680 | [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c) |
| 2.16 to 3.01 | `8D 1E 70 17` | 5744 | [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c) |

The wiki is not sure that 2.16 is the first of the second kind.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture, for both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. The ArchiveTeam wiki has the only description.

## Samples

- [LOGOPCL.ZIP](http://cd.textfiles.com/carousel344/028/LOGOPCL.ZIP) (v2.11-2.15)
- [KEENALP2.ZIP](http://cd.textfiles.com/megagames1/GAMES/APOGEE/KEENALP2.ZIP)
- [Coco's Super Shareware Box - II](https://archive.org/details/coco_share2) → DOS/DPRINTER/YB551.ZIP → most .COM files
- [dexvert samples: optiksCOM](https://sembiance.com/fileFormatSamples/image/optiksCOM/)

## Original software

OPTIKS writes this format but does not read it. Some of the free versions refuse to save it; from 2.18b it seems to work.

- [OPTIKS 2.11](http://cd.textfiles.com/carousel344/024/OKF211.ZIP)
- [OPTIKS 2.18b](http://cd.textfiles.com/swextrav1993/disk1/grprogs/okf218b.zip)
- [OPTIKS 2.20](http://cd.textfiles.com/simtel/simtel20/MSDOS/GRAPHICS/OKF220.ZIP)
- [OPTIKS 3.01](http://cd.textfiles.com/somuch/smsharew2/GRAPHICS/OK301.ZIP)

## Related formats

- [FMAC2COM](../f/fmac2com.md): a similar format by the same author

## Technical specification

From deark's source. After the program code comes the picture: the number of bytes in a row and the number of rows (2 bytes each, little-endian), then black and white pixels packed with PackBits.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/OPTIKS_COM_image>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OPTIKS_COM_image), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
