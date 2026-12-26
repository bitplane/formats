---
id: mix-picture-it
name: "MIX (Picture It!)"
also_known_as: []
kinds: ["raster"]
extensions: ["mix", "php"]
mime_types: ["image/vnd.mix"]
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "MIX (Picture It!)"
  pronom: ["fmt/936"]
  wikidata: []
  loc: []
  dexvert: ["pictureIt"]
opened_by: "closed program only"
status: researched
needs: ["specification", "reverse engineering"]
---

# MIX (Picture It!)

Pictures from Microsoft Picture It!, a photo program for home use that first came out in September 1996. The format is a variation of [FlashPix](../f/flashpix.md).

## How to recognise it

It is an [OLE2](https://en.wikipedia.org/wiki/Compound_File_Binary_Format) file and begins with `D0 CF 11 E0 A1 B1 1A E1`, like old Word files. Inside, the part `CompObj` contains the words `Picture It!`. The extension is `.mix`.

## Versions and variants

PRONOM lists one kind, [fmt/936](https://pronom.nationalarchives.gov.uk/fmt/936) (version 1). The ArchiveTeam wiki knows four, by the text in `CompObj`:

| Version | Text | Number |
|---|---|---|
| 1 | `Picture It! Picture`, `Microsoft Picture It! Picture`, `Microsoft Picture It! version 1 Picture`, `Picture It! Collage` | `56616800-C154-11CE-8553-00AA00A1F95B` |
| 2 | `Microsoft Picture It! version 2 Picture` | `2D722850-8C4B-11D0-A96F-00A0C905410D` |
| 3 | `Microsoft Picture It! version 3 Picture` | `18B8D020-B4FD-11D0-A97E-00A0C905410D` |
| 4 | `Microsoft Picture It! version 4 Picture` | the same as version 3 |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Microsoft Picture It!, PhotoDraw | the original programs |
| deark, XnView | show the small preview only |

## Documentation

None found for the file format.

- [Microsoft Picture It! on Wikipedia](https://en.wikipedia.org/wiki/Microsoft_Picture_It%21)

## Samples

- Random MIX files found on the web: <http://northstarcadillac.org/Copy_caddie_website/past_events/03_msra/03_msra/> ([archived copy](https://web.archive.org/web/20191225204117/https://northstarcadillac.org/Copy_caddie_website/past_events/03_msra/03_msra/)), <http://www.flynnpc.com/images/>
- [Sample MIX files](https://archive.org/details/microsoft_graphics_studio_-_picture_it_99)
- [dexvert samples: pictureIt](https://sembiance.com/fileFormatSamples/image/pictureIt/)

## Original software

- [Microsoft Digital Image Starter 2006](https://web.archive.org/web/20100222220057/http://download.microsoft.com/download/7/c/1/7c156099-eb1e-4046-9c38-b5eef806f0bc/DigitalImageStarter06.exe) (archived copy), a free program from Microsoft; whether it writes this format was not checked
- [Microsoft Picture It! 99](https://archive.org/details/microsoft_graphics_studio_-_picture_it_99) on archive.org
- [Microsoft Picture It! 1.0](https://winworldpc.com/product/picture-it) (1996) at WinWorld
- [Picture It! Publishing Silver Edition 2001](https://archive.org/details/picture-it-publishing-silver-edition-v.2001-2000-microsoft-4-cd-set) (2000) at the Internet Archive
- [Picture It! Publishing Platinum Edition 2001](https://archive.org/details/Nova_MSPictureItPlatinum2001_USA) at the Internet Archive

## Related formats

- [FlashPix](../f/flashpix.md): the format it comes from
- [MIX (PhotoDraw)](../m/mix-photodraw.md): another format with the same extension

## Technical specification

Nothing more than the way to tell the versions apart is known. See the table above.

## Open questions and notes

- [FILExt's list](https://filext.com/list/p) gives the ending `.php` for a picture of Picture It! Publishing (not checked: the site refuses automated readers). The two editions of 2001 above are the place to look

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MIX_(Picture_It!)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MIX_(Picture_It!)), CC0
- [deark: `formats.txt`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt): cfb module only extracts thumbnails and embedded images
- [dexvert: `src/format/image/pictureIt.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pictureIt.js)
