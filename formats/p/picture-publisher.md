---
id: picture-publisher
name: "Picture Publisher"
also_known_as: []
kinds: ["raster"]
extensions: ["pp4", "pp5", "ppf"]
mime_types: []
platforms: ["Windows"]
developers: ["Micrografx"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "Picture Publisher"
  pronom: ["x-fmt/176", "x-fmt/85", "fmt/1360"]
  wikidata: []
  loc: []
  dexvert: ["picturePublisher"]
opened_by: "unproven decoder only"
status: researched
needs: ["specification"]
---

# Picture Publisher

Picture Publisher is a discontinued graphics application from Micrografx who purchased the product from Astral in 1991 (source: <https://www.cbronline.com/news/micrografx_buys_astral_for_its_picture_publisher/>), later purchased in 2001 by Corel (source: <https://web.archive.org/web/20030221152618/http://www3.corel.com/cgi-bin/gx.cgi/AppLogic+FTContentServer?pagename=Corel/PressRelease/Details&id=ZZZZ8DJU86T>). After the acquisition by Corel, it was supported briefly, then quietly phased out in favor of [Corel Photo-Paint](../c/corel-photo-paint-image.md). This article is about its native raster graphics format which didn't exist until version 4. [CorelDRAW](../c/coreldraw.md) supports all 3 formats, but not in the latest 64bit versions (source: <http://product.corel.com/help/CorelDRAW/540223850/Main/EN/Documentation/wwhelp/wwhimpl/common/html/wwhelp.htm#href=CorelDRAW-Other-file-formats.html#4057796&single=true>).

## How to recognise it

- PP4 - Picture Publisher version 4 file headers begin with a similar sequence as [TIFF](../t/tiff.md)  `49 49 02 01`, and seem to have a TIFF marker later around byte 52. May be same format as MicroGrafx Crayola ART format (source: <https://archive.org/download/Crayola_Art_Studio_2_Micrografx_1995/Crayola%20Art%20Studio%202%20%28Micrografx%29%20%281995%29.ISO/FILES%2FBOARDW01.ART>)
- PP5 - Picture Publisher version 5 file headers begin with `50 50 55 42 49 49` or "PPUBII" in ASCII.
- PPF - Picture Publisher version 6-10 files are based on [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) format, with a "Contents" file within the container with the same format as PP5 files.

Names other tools give it: `Micrografx Picture Publisher 5.0 :pp5:`.

## Versions and variants

| Version | Date of the program | How it is stored | PRONOM |
|---|---|---|---|
| 4 (`.pp4`) | not found | a short header and a TIFF | [x-fmt/176](https://pronom.nationalarchives.gov.uk/x-fmt/176) |
| 5 (`.pp5`) | not found | Micrografx's own layout, starting `PPUBII` | [x-fmt/85](https://pronom.nationalarchives.gov.uk/x-fmt/85) |
| 6-10 (`.ppf`) | last release 2002 | version 5 data inside a Microsoft compound file | [fmt/1360](https://pronom.nationalarchives.gov.uk/fmt/1360) |

The program began in 1989 at Astral Development ([Wikipedia](https://en.wikipedia.org/wiki/Picture_Publisher)). The first versions had no format of their own.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: version 4 files, which carry one TIFF; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |
| PNGCrushCS (version 5 and PPF) | partial: version 5 checked on one sample; later PPF files (compound documents) not covered |
| picturePublisher (run by dexvert, win7) | original program |

PNGCrushCS says its layout came from: not stated.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [MicroGrafx Picture Publisher 10 (archived)](https://web.archive.org/web/20011205234314/http://www.micrografx.com/mgxproducts/picturepublisher/prodinfo.asp)

## Samples

- [PPF Sample File](https://archive.org/download/micro-grafx-picture-publisher-8-1998/MicroGrafx_PicturePublisher8_1998.iso/Tutorial%2FAR1.PPF)
- [dexvert samples: picturePublisher](https://sembiance.com/fileFormatSamples/image/picturePublisher/)
- [Picture Publisher 6.0](https://archive.org/details/mgx-picpub): `LOGO.PP5` and `SPACE.PP5` in `ENGLISH/WIN31/INSTALL`

## Original software

- Picture Publisher [4.0](https://archive.org/details/micrografx-picture-publisher-4.0) (1993), [4.0a](https://archive.org/details/picture_202308) (1994), [LE](https://archive.org/details/micrografx-picture-publisher-le-1994-01-english-3.5-1.44-mb) (1994), [5.0](https://archive.org/details/micrografx-picture-publisher-5.0_202407) (1994), [6.0](https://archive.org/details/mgx-picpub) (1996) and [8](https://archive.org/details/mgfx-pp8) (2000), all for Windows

None of them was opened for this page.

## Related formats

None recorded yet.

## Technical specification

No official description was found. PNGCrushCS says a version 4 file has a pointer at offset 0x2A to a complete TIFF. It says version 5 files hold a stack of objects, each a TIFF-like record packed with zlib.

## Open questions and notes

- an open decoder covers PP4 and PP5
- the later .PPF used by versions 6 to 10 still needs the original program
- The date on this page is the program's. The ArchiveTeam wiki says the format itself first came with version 4.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Picture_Publisher>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Picture_Publisher), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/PicturePublisher4`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PicturePublisher4)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 276
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/PicturePublisher`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PicturePublisher)
- [dexvert: `src/format/image/picturePublisher.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/picturePublisher.js)
- <https://en.wikipedia.org/wiki/Picture_Publisher>
- File list of the disc of [Picture Publisher 6.0](https://archive.org/details/mgx-picpub)
