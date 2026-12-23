---
id: dcx
name: "DCX"
also_known_as: []
kinds: ["raster"]
extensions: ["dcx"]
mime_types: []
platforms: []
developers: []
first_released: "~1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "DCX"
  pronom: ["x-fmt/348"]
  wikidata: []
  loc: []
  dexvert: ["dcx"]
opened_by: "library"
status: draft
needs: ["date", "versions"]
---

# DCX

DCX is an image file format based on [PCX](../p/pcx.md). It supports multiple images in a single file, and may be used for fax images.

## How to recognise it

Files begin with signature bytes `B1 68 DE 3A`.

Names other tools give it: `Multipage Zsoft Paintbrush Bitmap Graphics`, `DCX multi-page`, `Graphics Multipage PCX bitmap`, `deark: dcx`, `Zsoft Paintbrush :dcx:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Multipage Zsoft Paintbrush Bitmap Graphics | not given | [x-fmt/348](https://pronom.nationalarchives.gov.uk/x-fmt/348) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads |
| ImageMagick | reads and writes |
| wuimg | decodes the picture |
| iio2png | decodes the picture |
| abydosconvert | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| GIMP | separate converter |
| XnView | named in its format list, depth unknown |
| deark | stored pictures only |
| canvas5 (run by dexvert, win7) | another old program |
| hiJaakExpress (run by dexvert, win7) | another old program |
| pv (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [PCX File Format Summary](https://www.fileformat.info/format/pcx/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats) (includes information about DCX)
- [DCA/Intel Communicating Applications Specification](http://www.martinreddy.net/gfx/2d/DCX.txt) (page 54)

## Samples

- <http://cd.textfiles.com/bhawk1197/FAX/FAX_N523.ZIP> → SAMPLE.DCX
- [input.dcx](http://trac.imagemagick.org/browser/ImageMagick/branches/ImageMagick-6/PerlMagick/t/input.dcx) (PerlMagick test file)
- [dexvert samples: dcx](https://sembiance.com/fileFormatSamples/image/dcx/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

DCX files begin with a 4-byte signature.

Following that is a list of up to 1023 4-byte file offsets, terminated by an offset of 0.

Following that are the individual images, stored as embedded [PCX](../p/pcx.md) files. The first one usually starts at file offset 4100 (0x1004).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DCX), CC0
- [dexvert: `src/format/image/dcx.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/dcx.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 506
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 199
