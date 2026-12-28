---
id: miff
name: "MIFF"
also_known_as: ["Magick Image File Format", "Machine Independent File Format"]
kinds: ["raster"]
extensions: ["miff", "mif"]
mime_types: []
platforms: []
developers: ["John Cristy", "ImageMagick Studio"]
first_released: "1990"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: "MIFF"
  pronom: ["fmt/930"]
  wikidata: []
  loc: []
  dexvert: ["miff"]
opened_by: "library"
status: researched
needs: []
---

# MIFF

ImageMagick's own picture format. It can keep everything that ImageMagick knows about a picture. It is meant for passing pictures between steps of a job, not for long storage, since every new version of ImageMagick may add to it.

## How to recognise it

Usually begins with `id=ImageMagick`, sometimes with a capital `I`. In old files a comment in curly brackets may come first. The extensions are `.miff` and `.mif`.

Names other tools give it: `MIFF image data`, `ImageMagick Machine independent File Format bitmap`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Magick Image File Format | not given | [fmt/930](https://pronom.nationalarchives.gov.uk/fmt/930) |

There are no version numbers for the format itself. A header may have a `version` line, but the documentation does not list its values.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | the owner's own program; reads and writes everything |
| imconv (San Diego Supercomputer Center) | old converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MIFF](https://imagemagick.org/miff/), ImageMagick's own description
- [MIFF File Format Summary](https://www.fileformat.info/format/miff/egff.htm), from the Encyclopedia of Graphics File Formats
- [MIFF.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FMIFF%2FMIFF.TXT): description, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [dexvert samples: miff](https://sembiance.com/fileFormatSamples/image/miff/)
- [SWAN.MIF](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FMIFF%2FSWAN.MIF), [DNA.MIF](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FMIFF%2FDNA.MIF), [AQUARIUM.MIF](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FMIFF%2FAQUARIUM.MIF), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

- [ImageMagick](https://imagemagick.org/): writes the format

## Related formats

- [Magick Persistent Cache](../m/magick-persistent-cache.md): ImageMagick's other format, for use on the same computer only

## Technical specification

The header is text made of `key=value` pairs, separated by spaces or new lines. It ends with a colon. Only the first of these keys and the two sizes are required:

| Key | Meaning |
|---|---|
| `id` | always `ImageMagick` |
| `class` | `DirectClass` (every pixel has its colour) or `PseudoClass` (with a colour table) |
| `columns`, `rows` | width and height |
| `depth` | bits per colour value: 8, 16 or 32 |
| `colorspace`, `compression`, `matte` | colours, packing, transparency |

After it come any colour profile, the colour table and the pixels. Key and value pairs can come in any order, and comments in curly brackets can stand between them. A colour in the table has red, green and blue, each of 1 byte or, with a depth of 16, of 2. Numbers have the high byte first. The top row comes first. With `RLE` as compression, each pixel is followed by a byte with the number of equal pixels - 1. Several pictures can follow one another in one file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/ImageMagick>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MIFF), CC0
- [dexvert: `src/format/image/miff.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/miff.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 203
- [MIFF](https://imagemagick.org/miff/)
- <https://www.fileformat.info/format/miff/egff.htm>
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
