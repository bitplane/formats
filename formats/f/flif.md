---
id: flif
name: "FLIF"
also_known_as: []
kinds: ["raster"]
extensions: ["flif"]
mime_types: []
platforms: []
developers: ["Jon Sneyers", "Pieter Wuille"]
first_released: "2016"
date_basis: "sourced"
registry_ids:
  just_solve: "FLIF"
  pronom: ["fmt/872"]
  wikidata: ["Q21104579"]
  loc: []
  dexvert: ["flif"]
opened_by: "library"
status: researched
needs: []
---

# FLIF

FLIF (Free Lossless Image Format) is a compressed image file format. Images can be compressed losslessly or lossy.

It uses a compression algorithm called [MANIAC](https://fileformats.archiveteam.org/wiki/MANIAC) (Meta-Adaptive Near-zero Integer Arithmetic Coding), which is a form of [arithmetic coding](https://fileformats.archiveteam.org/wiki/arithmetic_coding).

## How to recognise it

FLIF files begin with ASCII "`FLIF`".

The byte at offset 4 is one of the characters from the ASCII string "`134ACDQSTacd`".

The byte at offset 5 is one of the characters from the ASCII string "`012`".

Names other tools give it: `Free Lossless Image Format`, `FLIF`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| first test version | October 2015 | | [Wikipedia: Free Lossless Image Format](https://en.wikipedia.org/wiki/Free_Lossless_Image_Format) |
| FLIF16 | September 2016 | first stable version; older files may not open | [Wikipedia: Free Lossless Image Format](https://en.wikipedia.org/wiki/Free_Lossless_Image_Format), ArchiveTeam wiki |

The latest software is 0.4, from November 2021. Its author has moved on to FUIF and JPEG XL, and FLIF is no longer developed. PRONOM: [fmt/872](https://pronom.nationalarchives.gov.uk/fmt/872).

## What opens it

| Program | What it does |
|---|---|
| [FLIF](https://github.com/FLIF-hub/FLIF) (C++) | the reference library and tools: read and write |
| [FLIF for Delphi, Lazarus and Free Pascal](https://github.com/Xelitan/FLIF-for-Delphi-Lazarus) | library |
| [flif2png](https://github.com/Xelitan/flif2png) | converts to PNG, PNM, BMP and JPG |
| ImageMagick | reads and writes, when built with the FLIF library |
| wuimg | decodes the picture |
| abydos | decodes the picture |
| XnView, IrfanView | read (Wikipedia) |
| Tom's Editor | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FLIF16 Specification](http://flif.info/spec.html)

### More links

- [FLIF website](http://flif.info/)
- [Free Lossless Image Format](https://en.wikipedia.org/wiki/Free_Lossless_Image_Format)
- [Some technical info](https://boards.openpandora.org/topic/18485-free-lossless-image-format-flif/)
- [More discussion](https://news.ycombinator.com/item?id=10317790)
- [Interview with FLIF creator](http://thepracticaldev.com/ben/interview-with-flif-creator-jon-sneyers)

## Samples

- <https://github.com/sveinbjornt/Phew/tree/master/sample-images> → *.flif
- <https://github.com/SaschaNaz/libflif.js/tree/master/sample> → *.flif
- [dexvert samples: flif](https://sembiance.com/fileFormatSamples/image/flif/)

## Original software

None recorded yet.

## Related formats

- [FUIF](../f/fuif.md): a later format by the same author
- [JPEG XL](../j/jpeg-xl.md): the format that both led to

## Technical specification

What the ArchiveTeam wiki says:

### History

FLIF was first announced in 2015, and the first stable version (named FLIF16) was released in 2016. Note that FLIF files or software created before about 2016-08 are likely to be incompatible with the current FLIF format. The creator, Jon Sneyers, later created another graphic format, [FUIF](../f/fuif.md), designed for responsive web design.

### Libraries

- [FLIF reference software](https://github.com/FLIF-hub/FLIF)
- [Library for Delphi/Lazarus/Free Pascal](https://github.com/Xelitan/FLIF-for-Delphi-Lazarus) - open source library

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FLIF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FLIF), CC0
- [dexvert: `src/format/image/flif.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/flif.js)
- [Wikipedia: Free Lossless Image Format](https://en.wikipedia.org/wiki/Free_Lossless_Image_Format)
