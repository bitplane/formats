---
id: graphic-workshop-thumbnail
name: "Graphic Workshop Thumbnail"
also_known_as: []
kinds: ["raster"]
extensions: ["thn"]
mime_types: []
platforms: ["Windows"]
developers: ["Alchemy Mindworks"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Graphic Workshop Thumbnail"
  pronom: ["fmt/336"]
  wikidata: []
  loc: []
  dexvert: ["graphicWorkshopThumbnail"]
opened_by: "open tool"
status: researched
needs: []
---

# Graphic Workshop Thumbnail

Graphic Workshop for Windows Thumbnail (.thn) is a thumbnail image format associated with the Graphic Workshop line of image management software from Alchemy Mindworks. It was probably first used by Graphic Workshop for Windows v1.1 (for Windows 3.x).

The image is 96×96 pixels, and uses a 256-color palette.

## How to recognise it

Known files are exactly 9480 bytes in size, and begin with ASCII "`THNL`". At offset 4 are the bytes `0x00 0x01` (in files using the original palette), or `0x01 0x01` (newer palette / RGB332).

Names other tools give it: `Graphics Workshop for Windows Thumbnail`, `deark: gws_thn`.

## Versions and variants

There are two fixed sets of colours. The byte at offset 4 tells which one. PRONOM: [fmt/336](https://pronom.nationalarchives.gov.uk/fmt/336).

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| Graphic Workshop for Windows | original program: reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Graphic Workshop Professional website](http://www.mindworkshop.com/gwspro.html)

## Samples

- The Graphic Workshop downloads in the Software section include a few THN files.
- [Chip Internet](https://archive.org/details/chipinternet) → WWWPAGES/INTERNET/ZRZUTY/*.THN (old format)
- [PC FORMAT #11 1997 CD 1](https://archive.org/details/pcformat-11-CD1) → ZINCO/IMAGES/*.THN (new format)
- [dexvert samples: graphicWorkshopThumbnail](https://sembiance.com/fileFormatSamples/image/graphicWorkshopThumbnail/)

## Original software

- Graphic Workshop for Windows [1.1a](http://cd.textfiles.com/companionforwindows/GRAPHICS/GWSWIN11.ZIP) and [1.1u](http://cd.textfiles.com/simtel/simtel9606/WIN3/GRAPHICS/GWSWN11U.ZIP), Windows 3.x; write the format

## Related formats

- [Graphic Workshop self-displaying picture](../g/graphic-workshop-self-displaying-picture.md): by the same makers

## Technical specification

From deark, whose author worked it out from files: `THNL`, two bytes that may be a version, a comment and key words of 129 bytes each, and the pixels from offset 264. There is one byte per pixel, with the bottom line first.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Graphic_Workshop_Thumbnail>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Graphic_Workshop_Thumbnail), CC0
- [deark: `modules/gws.c` line 305](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/gws.c#L305)
