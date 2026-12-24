---
id: jpm
name: "JPM"
also_known_as: ["JPEG 2000 compound image"]
kinds: ["document, catalogue or container"]
extensions: ["jpm"]
mime_types: ["image/jpm"]
platforms: []
developers: ["Joint Photographic Experts Group"]
first_released: "2003"
date_basis: "sourced"
registry_ids:
  just_solve: "JPM"
  pronom: ["fmt/463"]
  wikidata: []
  loc: ["fdd000144"]
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["reverse engineering"]
---

# JPM

JPM (JPEG 2000 compound image) is the image format defined by Part 6 of the [JPEG 2000](https://fileformats.archiveteam.org/wiki/JPEG_2000) standard (ISO/IEC 15444-6). JPM is an extension to the [JP2](../j/jp2.md) format, and was developed for multi-page documents with multiple objects per page. Like [JPX](../j/jpx.md), it also supports a number of alternative compression methods ([JPEG](../j/jpeg.md), [JBIG](../j/jbig.md), [JPEG-LS](../j/jpeg-ls.md), T.45 [Run-length colour encoding](https://fileformats.archiveteam.org/wiki/Run-length_colour_encoding), and for some purposes [Modified Huffman](https://fileformats.archiveteam.org/wiki/Modified_Huffman), [Modified READ](https://fileformats.archiveteam.org/wiki/Modified_READ), [Modified Modified READ](https://fileformats.archiveteam.org/wiki/Modified_Modified_READ), [JBIG2](../j/jbig2.md)).

## How to recognise it

JPM files start with bytes `00 00 00 0c 6a 50 20 20 0d 0a 87 0a 00 00 00 14 66 74 79 70 6a 70 6d 20`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| ISO/IEC 15444-6:2003 | 2003 | First edition | [Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000144.shtml) |
| Amendment 1 | 2007 | Hidden metadata | [Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000144.shtml) |
| ITU-T T.805 | January 2012 | The ITU's copy of the standard | [ITU](https://www.itu.int/rec/T-REC-T.805/en) |

PRONOM lists it as [fmt/463](https://pronom.nationalarchives.gov.uk/fmt/463).

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| OpenJPEG and ImageMagick | partial: both only know the plain JP2 layout: ImageMagick registers the name JPM but hands the file to OpenJPEG's JP2 reader, which stops if the top-level JP2 header is missing and knows no pages or layers |
| XnView | needs a closed or Windows-only part |
| deark | identifies only: names the JPM brand |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITU-T Rec. T.805](http://www.itu.int/rec/T-REC-T.805/en)
- [ISO/IEC 15444-6:2013](http://www.iso.org/iso/home/store/catalogue_ics/catalogue_detail_ics.htm?csnumber=61124)
- [JPEG 2000 Committee Drafts](http://old.jpeg.org/jpeg2000/CDs15444.html) ([archived copy](https://web.archive.org/web/20160909080158/http://old.jpeg.org/jpeg2000/CDs15444.html)) → [fcd15444-6.pdf](http://old.jpeg.org/public/fcd15444-6.pdf)
- [ITU-T Rec. T.44](http://www.itu.int/rec/T-REC-T.44/en): Mixed Raster Content (referenced by the JPM specification)
- [Library of Congress: JPM](https://www.loc.gov/preservation/digital/formats/fdd/fdd000144.shtml)

### More links

- [JPEG 2000](https://en.wikipedia.org/wiki/JPEG_2000)
- [JPEG 2000 web site](http://www.jpeg.org/jpeg2000/index.html)
- [JPEG 2000 Part 6 web site](http://www.jpeg.org/jpeg2000/j2kpart6.html) ([archived copy](https://web.archive.org/web/20140404015856/http://jpeg.org/jpeg2000/j2kpart6.html))

## Samples

- [JPEG 2000 sample images](http://www.opf-labs.org/format-corpus/jp2k-formats/)

## Original software

- LuraTech is said to have sold JPM tools; no download was found.
- XnView opens it with a third party's plug-in, on Windows only.

## Related formats

- [JP2](../j/jp2.md) and [JPX](../j/jpx.md): the same box structure
- [LuraDocument](../l/luradocument-format.md): another layered page format; its maker, LuraTech, also sold JPM tools
- [TIFF-FX](../t/tiff-fx.md): uses the same layered page model

## Technical specification

From the [Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000144.shtml):

- A file is a list of boxes, as in JP2. It holds one or more pages, each made of layout objects: a mask that shapes an area and a picture that fills it.
- Masks and pictures can each use a different compression, named by a number: uncompressed, fax Group 3 or 4, JBIG, JPEG, JPEG-LS, JPEG 2000 and others.
- Parts of the data may sit in other files or on a server.

## Open questions and notes

- Full readers that draw the pages were not found. OpenJPEG and ImageMagick stop at the plain JP2 layout.

## Sources

- Date: <https://en.wikipedia.org/wiki/JPEG_2000>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPM), CC0
- <https://github.com/uclouvain/openjpeg/blob/8314119b067c0fc77834731168daaebd379fdb12/src/lib/openjp2/jp2.c> line 2868
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 253
- [deark: `modules/bmff.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bmff.c)
- <https://www.loc.gov/preservation/digital/formats/fdd/fdd000144.shtml>
