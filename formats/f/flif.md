---
id: flif
name: "FLIF"
also_known_as: []
kinds: ["raster"]
extensions: ["flif"]
mime_types: []
platforms: []
developers: []
first_released: "2016"
date_basis: "sourced"
registry_ids:
  just_solve: "FLIF"
  pronom: ["fmt/872"]
  wikidata: ["Q21104579"]
  loc: []
  dexvert: ["flif"]
opened_by: "library"
status: draft
needs: ["versions"]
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

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Free Lossless Image Format (FLIF) | not given | [fmt/872](https://pronom.nationalarchives.gov.uk/fmt/872) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes, with conditions |
| abydosconvert | decodes the picture |
| wuimg | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [FLIF reference software](https://github.com/FLIF-hub/FLIF)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)
- [abydos](http://snisurset.net/code/abydos/)
- [flif2png](https://github.com/Xelitan/flif2png) - command line converter FLIF to PNG/PNM/BMP/JPG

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

None recorded yet.

## Technical specification

Not written yet.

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
