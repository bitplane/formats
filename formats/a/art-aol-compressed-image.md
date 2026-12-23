---
id: art-aol-compressed-image
name: "ART (AOL compressed image)"
also_known_as: []
kinds: ["raster"]
extensions: ["art"]
mime_types: []
platforms: []
developers: ["AOL"]
first_released: "~1994"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ART (AOL compressed image)"
  pronom: ["fmt/666"]
  wikidata: []
  loc: []
  dexvert: ["aolART"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# ART (AOL compressed image)

ART, also known as AOL compressed image or Johnson-Grace compressed file, is a lossy-compressed image file format used by America Online ([AOL](https://fileformats.archiveteam.org/wiki/AOL)).

## How to recognise it

Files begin with ASCII "`JG`".

Unrelated formats that could be confused for this format include [Jigsaw (Walter A. Kuhn)](../j/jigsaw.md), [JGF5](../j/jgf5-image-format.md), and [JGPAK](https://fileformats.archiveteam.org/wiki/JGPAK).

For the two bytes at offset 2, four possibilities have been observed:
 03 0e
 04 0e
 05 07
 06 07

Names other tools give it: `AOL ART image`, `AOL ART (Johnson-Grace compressed) bitmap`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| ART image format | not given | [fmt/666](https://pronom.nationalarchives.gov.uk/fmt/666) |

## What opens it

| Program | What it does |
|---|---|
| dbrant/imageformats and arttool (open source, .NET) | decodes the picture: "Johnson-Grace images" |
| aolart2ppm2015 (run by dexvert, wine) | another old program |
| aolart2ppm2007 (run by dexvert, wine) | another old program |
| graphicWorkshopProfessional (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Graphics Workshop Professional w/ Plugin](http://www.mindworkshop.com/gwsplugins.html#ART)
- [Older Acdsee Software compatibility](https://web.archive.org/web/20111001034124/<https://www.acdsee.com/en/support/file-formats/)>

## Documentation

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/ART_image_file_format)
- [ART Compression](http://www.fileformat.info/mirror/egff/ch09_08.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

- <http://samples.libav.org/image-samples/ART/>
- [dexvert samples: aolART](https://sembiance.com/fileFormatSamples/image/aolART/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ART_(AOL_compressed_image)), CC0
- <https://raw.githubusercontent.com/dbrant/imageformats/master/README.md>
- [dexvert: `src/format/image/aolART.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/aolART.js)
