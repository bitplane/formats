---
id: jpx
name: "JPX"
also_known_as: ["JPEG 2000 Part 2"]
kinds: ["raster"]
extensions: ["jpf", "jpx"]
mime_types: ["image/jpx"]
platforms: []
developers: ["Joint Photographic Experts Group"]
first_released: "2002"
date_basis: "sourced; date of the ITU edition"
registry_ids:
  just_solve: "JPX"
  pronom: ["fmt/151"]
  wikidata: []
  loc: ["fdd000154"]
  dexvert: []
opened_by: "library"
status: researched
needs: ["specification"]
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

| Version | Date | What changed | Source |
|---|---|---|---|
| ITU-T T.801, ISO/IEC 15444-2 | August 2002 (ITU), 2004 (ISO) | First edition. JPX is Annex M, its metadata Annex N | [ITU](https://www.itu.int/rec/T-REC-T.801/en), [Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000154.shtml) |
| Amendments | 2005–2013 | Several amendments and corrections | [ITU](https://www.itu.int/rec/T-REC-T.801/en) |
| T.801, later editions | June 2021, August 2023 | 2023 is in force | [ITU](https://www.itu.int/rec/T-REC-T.801/en) |

"Baseline JPX" is a simpler subset defined in the same standard. PRONOM lists JPX as [fmt/151](https://pronom.nationalarchives.gov.uk/fmt/151).

## What opens it

| Program | What it does |
|---|---|
| Pillow, ImageMagick | through OpenJPEG: only files that keep to the plain JP2 layout; the extra JPX features are ignored |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [JPEG 2000 Part 2 (Extensions) Annex M](http://old.jpeg.org/public/15444-2annexm.pdf) ([archived copy](https://web.archive.org/web/20161011044237/http://old.jpeg.org/public/15444-2annexm.pdf)): JPX extended file format Syntax
- [JPEG 2000 Part 2 (Extensions) Annex N](http://old.jpeg.org/public/15444-2annexn.pdf) ([archived copy](https://web.archive.org/web/20151028180255/http://old.jpeg.org/public/15444-2annexn.pdf)): JPX file format extended metadata definition and syntax
- [JPEG 2000 Committee Drafts](http://old.jpeg.org/jpeg2000/CDs15444.html) ([archived copy](https://web.archive.org/web/20160909080158/http://old.jpeg.org/jpeg2000/CDs15444.html)) → [fcd15444-2.pdf](http://old.jpeg.org/public/fcd15444-2.pdf)
- [ISO/IEC 15444-2](http://www.iso.org/iso/home/store/catalogue_tc/catalogue_detail.htm?csnumber=33160) (not free to download)
- [ITU-T Rec. T.801](http://www.itu.int/rec/T-REC-T.801/en) (not free to download)
- [Library of Congress: JPX](https://www.loc.gov/preservation/digital/formats/fdd/fdd000154.shtml)

### More links

- [JPEG 2000](https://en.wikipedia.org/wiki/JPEG_2000)

## Samples

- [JPEG 2000 sample images](http://www.opf-labs.org/format-corpus/jp2k-formats/)

## Original software

None recorded yet.

## Related formats

- [JP2](../j/jp2.md): the simpler format it extends
- [JPM](../j/jpm.md): the sister format for layered pages
- [GMLJP2](../g/gmljp2.md): adds map information to JPX or JP2 files

## Technical specification

What the ArchiveTeam wiki says:

### Editors' notes

There must be a story behind why the JPX filename extension is .jpf instead of .jpx, but we have not been able to locate it. Perhaps it was originally intended to be .jpx, but was changed due to a conflict. The next most common use of .jpx seems to be for JBuilder project files.

## Open questions and notes

- The old jpeg.org copies of Annexes M and N were not checked one by one; the matching JP2 file is gone (404).
- `.jpx` is also a design for Janome's embroidery machines: [Janome JPX](../j/janome-jpx-embroidery.md)

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPX), CC0
- [pillow: `src/PIL/Jpeg2KImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/Jpeg2KImagePlugin.py)
- Date: [ITU-T T.801 edition list](https://www.itu.int/rec/T-REC-T.801/en)
- <https://www.loc.gov/preservation/digital/formats/fdd/fdd000154.shtml>
