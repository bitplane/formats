---
id: radiance-hdr
name: "Radiance HDR"
also_known_as: ["RGBE", "Radiance Picture"]
kinds: ["raster"]
extensions: ["hdr", "rgbe", "xyze", "pic", "rad"]
mime_types: ["image/vnd.radiance"]
platforms: []
developers: ["Greg Ward", "Lawrence Berkeley National Laboratory"]
first_released: "~1989"
date_basis: "estimate, with a sourced limit of >=1985"
registry_ids:
  just_solve: "Radiance HDR"
  pronom: ["fmt/591"]
  wikidata: []
  loc: []
  dexvert: ["radiance"]
opened_by: "library"
status: researched
needs: ["date"]
---

# Radiance HDR

Pictures with a very large range of brightness, from Radiance, a program by Greg Ward that computes how light falls in a room. The values are real amounts of light, and not only colours for a screen.

## How to recognise it

The official filename extensions are .pic, .hdr, .rgbe, and .xyze. Some third-party applications use .rad, though that conflicts with [Radiance Scene Description](https://fileformats.archiveteam.org/wiki/Radiance_Scene_Description) format. Some sources say that .img is also used.

Files are supposed to begin with an ASCII signature of "`#?RADIANCE`". However, some apparently begin with "`#?RGBE`" instead, and some have no signature line at all. Note that some of Radiance's other file formats also use the "`#?RADIANCE`" signature.

Names other tools give it: `Radiance RGBE Image Format`, `Radiance HDR image data`, `Radiance High Dynamic Range bitmap`, `piped hdr sequence (hdr_pipe)`, `HDRI :hdri:`, `image/vnd.radiance`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| before Radiance 2.0 | the older way of packing | [ra_rgbe](https://radsite.lbl.gov/radiance/man_html/ra_rgbe.1.html) |
| from Radiance 2.0 | the newer one; older programs cannot read it | [ra_rgbe](https://radsite.lbl.gov/radiance/man_html/ra_rgbe.1.html) |

PRONOM has one entry, [fmt/591](https://pronom.nationalarchives.gov.uk/fmt/591).

## What opens it

| Program | What it does |
|---|---|
| [Radiance](https://www.radiance-online.org/) (C) | the owner's own; reads and writes |
| ImageMagick | reads and writes (HDR) |
| image-rs | reads and writes |
| FFmpeg | decodes the picture |
| OpenImageIO | decodes the picture |
| [abydos](http://snisurset.net/code/abydos/) | decodes the picture |
| [pfstools](http://pfstools.sourceforge.net/index.html) | used by dexvert to convert |
| GIMP | used by dexvert to convert |
| XnView | in its format list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Radiance file formats](https://radsite.lbl.gov/radiance/refer/filefmts.pdf), Greg Ward Larson, page 28: the owner's description
- [Radiance website](https://radsite.lbl.gov/radiance/)
- [Wikipedia: RGBE image format](https://en.wikipedia.org/wiki/RGBE_image_format)
- [Media type registration](https://www.iana.org/assignments/media-types/image/vnd.radiance), IANA
- [FORMAT.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FRADNCE%2FFORMAT.TXT): description, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [COLOR.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FRADNCE%2FCOLOR.C) and [RA_PPM.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FRADNCE%2FRA_PPM.C): code in C, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [HDR Image Gallery](http://pfstools.sourceforge.net/hdr_gallery.html) (also [here](http://sourceforge.net/p/pfstools/code/HEAD/tree/webpage/trunk/hdr_gallery/))
- <http://radsite.lbl.gov/radiance/pub/pics/index.html>
- [dexvert samples: radiance](https://sembiance.com/fileFormatSamples/image/radiance/)

## Original software

None recorded yet.

## Related formats

- [JPEG-HDR](../j/jpeg-hdr.md): a later format by the same author
- [OpenEXR](../o/openexr.md): another format for the same kind of picture
- [packPNM](../p/packpnm.md): a packer that also reads HDR

## Technical specification

The file has three parts:

1. Lines of text. The first is `#?RADIANCE`. A line `FORMAT=` must say `32-bit_rle_rgbe` or `32-bit_rle_xyze`. Others give the exposure, the program and the view. An empty line ends this part.
2. One line with the size, such as `-Y 480 +X 640`.
3. The rows, packed in runs.

Each row is packed on its own. A pixel has four bytes: one for each of three colours, and an exponent for all of them. The error is about 1%.

From ImageMagick's [`hdr.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/hdr.c):

- The value of a colour is its byte times 2 to the power of (exponent - 136). If the exponent is 0, the pixel is black.
- `-Y` 480 `+X` 640 is the usual order: the top row first, each from left to right. `+Y` means the bottom row first, `-X` from right to left. If X comes first, the picture is turned and the "rows" are columns ([file formats of Radiance](https://radsite.lbl.gov/radiance/refer/filefmts.pdf)).
- **Newer packing**, for rows of 8 to 32767 pixels: a row starts with the bytes 2 and 2 and its width in 2 bytes, high byte first. Then come all reds, all greens, all blues and all exponents, each packed for itself. A count above 128 means that the next byte is repeated count - 128 times; a count from 1 to 128 is followed by that many plain bytes.
- A row that doesn't start so has plain pixels of 4 bytes each, or the **older packing**: a pixel of 1, 1, 1 and *n* repeats the pixel before it *n* times; if several of these follow each other, they hold the higher bytes of the count, the lowest first. ImageMagick does not read this one.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Radiance_(software)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Radiance_HDR), CC0
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/radiance.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/radiance.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 180
- <https://radsite.lbl.gov/radiance/refer/filefmts.pdf>
- <https://radsite.lbl.gov/radiance/man_html/ra_rgbe.1.html>
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
