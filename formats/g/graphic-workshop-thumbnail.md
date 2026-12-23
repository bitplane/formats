---
id: graphic-workshop-thumbnail
name: "Graphic Workshop Thumbnail"
also_known_as: []
kinds: ["raster"]
extensions: ["thn"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Graphic Workshop Thumbnail"
  pronom: ["fmt/336"]
  wikidata: []
  loc: []
  dexvert: ["graphicWorkshopThumbnail"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Graphic Workshop Thumbnail

Graphic Workshop for Windows Thumbnail (.thn) is a thumbnail image format associated with the Graphic Workshop line of image management software from Alchemy Mindworks. It was probably first used by Graphic Workshop for Windows v1.1 (for Windows 3.x).

The image is 96×96 pixels, and uses a 256-color palette.

## How to recognise it

Known files are exactly 9480 bytes in size, and begin with ASCII "`THNL`". At offset 4 are the bytes `0x00 0x01` (in files using the original palette), or `0x01 0x01` (newer palette / RGB332).

Names other tools give it: `Graphics Workshop for Windows Thumbnail`, `deark: gws_thn`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Graphic Workshop for Windows Thumbnail File | not given | [fmt/336](https://pronom.nationalarchives.gov.uk/fmt/336) |

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: the format is itself a 96x96 thumbnail, so this is the whole picture |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Graphic Workshop for Windows: [v1.1a](http://cd.textfiles.com/companionforwindows/GRAPHICS/GWSWIN11.ZIP) · [v1.1u](http://cd.textfiles.com/simtel/simtel9606/WIN3/GRAPHICS/GWSWN11U.ZIP)
- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [Graphic Workshop Professional website](http://www.mindworkshop.com/gwspro.html)

## Samples

- The Graphic Workshop downloads in the Software section include a few THN files.
- [Chip Internet](https://archive.org/details/chipinternet) → WWWPAGES/INTERNET/ZRZUTY/*.THN (old format)
- [PC FORMAT #11 1997 CD 1](https://archive.org/details/pcformat-11-CD1) → ZINCO/IMAGES/*.THN (new format)
- [dexvert samples: graphicWorkshopThumbnail](https://sembiance.com/fileFormatSamples/image/graphicWorkshopThumbnail/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Graphic_Workshop_Thumbnail>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Graphic_Workshop_Thumbnail), CC0
