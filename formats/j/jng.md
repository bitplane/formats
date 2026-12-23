---
id: jng
name: "JNG"
also_known_as: []
kinds: ["raster"]
extensions: ["jng"]
mime_types: []
platforms: []
developers: ["PNG Development Group"]
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: "JNG"
  pronom: ["fmt/529"]
  wikidata: []
  loc: []
  dexvert: ["jng"]
opened_by: "library"
status: researched
needs: []
---

# JNG

JNG (JPEG Network Graphics) is an image file format. It encapsulates a [JPEG](../j/jpeg.md) datastream, and adds support for transparency.

It is essentially the lossy-compression counterpart to [PNG](../p/png.md). It was developed so that [MNG](../m/mng.md) could use it as a building block.

## How to recognise it

Files begin with `8B 'J' 'N' 'G' 0D 0A 1A 0A`.

Names other tools give it: `JPEG Network Graphics`, `JNG video data`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 0.95 | not given | First public release | [specification](http://www.libpng.org/pub/mng/spec/jng.html) |
| 0.96 | 18 July 1999 | Revision | [specification](http://www.libpng.org/pub/mng/spec/jng.html) |
| 0.98 | 1 October 2000 | Revision; `JSEP` limited to files with both 8-bit and 12-bit pictures | [specification](http://www.libpng.org/pub/mng/spec/jng.html) |
| 1.0 | 31 January 2001 | No changes; the final version | [specification](http://www.libpng.org/pub/mng/spec/jng.html), [fmt/529](https://pronom.nationalarchives.gov.uk/fmt/529) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| abydosconvert | decodes the picture |
| XnView | needs a closed or Windows-only part |
| [libmng](https://sourceforge.net/projects/libmng/) (C) | the reference library for MNG; reads, shows and writes |
| Konvertor | named by the ArchiveTeam wiki; not checked |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [JNG 1.0](http://www.libpng.org/pub/mng/spec/jng.html)

## Samples

- [dexvert samples: jng](https://sembiance.com/fileFormatSamples/image/jng/)

## Original software

None recorded yet.

## Related formats

- [MNG](../m/mng.md): the animation format JNG was made for; it can hold JNG pictures
- [PNG](../p/png.md): same chunk structure, and used for the transparency
- [JPEG](../j/jpeg.md): the colour data

## Technical specification

Built like PNG: an 8-byte signature, then chunks, big-endian.

- `JHDR`: width, height, colour type, sample depth and compression for the picture, and the same for the transparency.
- `JDAT`: one JPEG file split over one or more chunks.
- `IDAT`: transparency as a PNG greyscale picture, or `JDAA`: transparency as an 8-bit greyscale JPEG. They may be mixed in between the `JDAT` chunks.
- `JSEP`: divides an 8-bit JPEG from a 12-bit JPEG of the same picture when a file has both.
- `IEND`: the end. Most of PNG's other chunks may also appear.

## Open questions and notes

- Wikipedia is given as the source for 2001; the specification's own history confirms it.

## Sources

- Date: <https://en.wikipedia.org/wiki/JPEG_Network_Graphics>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JNG), CC0
- [dexvert: `src/format/image/jng.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/jng.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 231
- [JNG 1.0 specification](http://www.libpng.org/pub/mng/spec/jng.html), 31 January 2001
