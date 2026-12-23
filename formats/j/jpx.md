---
id: jpx
name: "JPX"
also_known_as: []
kinds: ["raster"]
extensions: ["jpf", "jpx"]
mime_types: ["image/jpx"]
platforms: []
developers: []
first_released: "~2001"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "JPX"
  pronom: ["fmt/151"]
  wikidata: []
  loc: ["fdd000154"]
  dexvert: []
opened_by: "library"
status: draft
needs: ["date", "versions"]
---

# JPX

JPX is a complex and versatile image file format, defined in Part 2 of the [JPEG 2000](https://fileformats.archiveteam.org/wiki/JPEG_2000) standard (ISO/IEC 15444-2).

It is an extension of [JP2](../j/jp2.md) format. In addition to the JP2 feature set, JPX offers:
- Extended colour space support
- Mechanisms for including opacity information
- Fragmented codestreams (even across multiple files)
- The possibility to combine multiple codestreams as composites or animations
- The possibility to use compression methods other than [JPEG 2000 codestream](../j/jpeg-2000-codestream.md) ([wavelet compression](https://fileformats.archiveteam.org/wiki/wavelet_compression)): uncompressed, [Modified Huffman](https://fileformats.archiveteam.org/wiki/Modified_Huffman), [Modified READ](https://fileformats.archiveteam.org/wiki/Modified_READ), [Modified Modified READ](https://fileformats.archiveteam.org/wiki/Modified_Modified_READ), [JBIG](../j/jbig.md), [JPEG](../j/jpeg.md), [JPEG-LS](../j/jpeg-ls.md), [JBIG2](../j/jbig2.md)

The JPX specification is apparently so large and difficult that its creators felt the need to define a simpler subset of it named Baseline JPX, which lies between JP2 and the full JPX format in complexity. Baseline JPX files, for example, can only use wavelet compression.

## How to recognise it

The current version of the standard clearly states that the official filename extension is .jpf, and doesn't even mention .jpx as a possibility. However, some reputable sources say that .jpx is legitimate, or even preferred.

JPX files begin with bytes `00 00 00 0c 6a 50 20 20 0d 0a 87 0a ?? ?? ?? ?? 66 74 79 70 6a 70 78 20`.

Note that some Adobe applications (most notably [Adobe Photoshop](https://fileformats.archiveteam.org/wiki/Adobe_Photoshop)) produce JPX images that erroneously start with the [JP2](../j/jp2.md) byte sequence (i.e. the last 4 bytes in the string above are `6a 70 32 20`). This makes them (superficially) indistinguishable from JP2 images.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| JPX (JPEG 2000 part 2) | not given | [fmt/151](https://pronom.nationalarchives.gov.uk/fmt/151) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads |
| ImageMagick | reads and writes, with conditions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [JPEG 2000 Part 2 (Extensions) Annex M](http://old.jpeg.org/public/15444-2annexm.pdf): JPX extended file format Syntax
- [JPEG 2000 Part 2 (Extensions) Annex N](http://old.jpeg.org/public/15444-2annexn.pdf): JPX file format extended metadata definition and syntax
- [JPEG 2000 Committee Drafts](http://old.jpeg.org/jpeg2000/CDs15444.html) → [fcd15444-2.pdf](http://old.jpeg.org/public/fcd15444-2.pdf)
- [ISO/IEC 15444-2](http://www.iso.org/iso/home/store/catalogue_tc/catalogue_detail.htm?csnumber=33160) (not free to download)
- [ITU-T Rec. T.801](http://www.itu.int/rec/T-REC-T.801/en) (not free to download)

### More links

- [JPEG 2000](https://en.wikipedia.org/wiki/JPEG_2000)

## Samples

- [JPEG 2000 sample images](http://www.opf-labs.org/format-corpus/jp2k-formats/)

## Original software

None recorded yet.

## Related formats

- [GMLJP2](../g/gmljp2.md) is a metadata standard that allows one to include geospatial metadata in georeferenced JPX images.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Editors' notes

There must be a story behind why the JPX filename extension is .jpf instead of .jpx, but we have not been able to locate it. Perhaps it was originally intended to be .jpx, but was changed due to a conflict. The next most common use of .jpx seems to be for JBuilder project files.

## Open questions and notes

- only files that keep to the plain JP2 layout
- the extra JPX features are ignored

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPX), CC0
- [pillow: `src/PIL/Jpeg2KImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/Jpeg2KImagePlugin.py)
