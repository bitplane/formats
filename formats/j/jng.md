---
id: jng
name: "JNG"
also_known_as: []
kinds: ["raster"]
extensions: ["jng"]
mime_types: []
platforms: []
developers: []
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: "JNG"
  pronom: ["fmt/529"]
  wikidata: []
  loc: []
  dexvert: ["jng"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# JNG

JNG (JPEG Network Graphics) is an image file format. It encapsulates a [JPEG](../j/jpeg.md) datastream, and adds support for transparency.

It is essentially the lossy-compression counterpart to [PNG](../p/png.md). It was developed so that [MNG](../m/mng.md) could use it as a building block.

## How to recognise it

Files begin with `8B 'J' 'N' 'G' 0D 0A 1A 0A`.

Names other tools give it: `JPEG Network Graphics`, `JNG video data`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| JPEG Network Graphics | not given | [fmt/529](https://pronom.nationalarchives.gov.uk/fmt/529) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| abydosconvert | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| XnView | needs a closed or Windows-only part |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [libmng](http://sourceforge.net/projects/libmng/)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [JNG 1.0](http://www.libpng.org/pub/mng/spec/jng.html)

## Samples

- [dexvert samples: jng](https://sembiance.com/fileFormatSamples/image/jng/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/JPEG_Network_Graphics>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JNG), CC0
- [dexvert: `src/format/image/jng.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/jng.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 231
