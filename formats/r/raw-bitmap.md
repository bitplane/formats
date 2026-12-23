---
id: raw-bitmap
name: "Raw bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["raw", "rgb", "yuv"]
mime_types: []
platforms: []
developers: []
first_released: "?1960"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Raw bitmap"
  pronom: ["x-fmt/185"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: []
---

# Raw bitmap

Not one format, but a name for files that have only pixels and nothing else. There is no size, no colour information and no signature, so somebody has to know these. They are best for short use inside one program.

## How to recognise it

It cannot be recognised. Sometimes the size of the file helps: width × height × bytes per pixel must fit. The extension `.raw` is used for many other things too, such as the raw photos of cameras.

## Versions and variants

None. PRONOM has an entry [x-fmt/185](https://pronom.nationalarchives.gov.uk/x-fmt/185), "Raw Bitmap", without a version.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes, if the size and depth are given. It has names such as `RGB`, `GRAY`, `CMYK`, `YUV` and `MONO`, and others for one colour only (`R`, `G`, `B`) |
| Netpbm | `rawtoppm` decodes the picture, if the size is given |
| [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities) | `rgbff` and `bitff` read many orders of colours and bits |
| [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer) | listed by the ArchiveTeam wiki |
| XnView | in its format list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None, as there is no one format.

## Samples

- [dexvert samples: rawBitmap](https://sembiance.com/fileFormatSamples/image/rawBitmap/)

## Original software

None recorded yet.

## Related formats

Files that are only pixels, but have a known size or one more small part:

- [Sony Mavica 411](../s/sony-mavica-411.md), [PGF (Portfolio Graphics)](../p/pgf-portfolio-graphics.md): always the same size, so they can be read
- [BSAVE](../b/bsave-image.md): has a header, but it does not say enough
- [NV12](../n/nv12.md), [UYVY](../u/uyvy-pal-raw-yuv-4-2-2.md), [YUV](../y/yuv.md): raw video pictures
- Many screens of old home computers are a copy of the computer's memory

## Technical specification

To read such a file one must know:

- the width, and whether rows are filled up to a fixed length
- the order of the colours (RGB, BGR, grey and so on) and whether they are mixed or one after another
- the number of bits, and the order of bytes and bits
- how many bytes to skip at the beginning, if any

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Raw_bitmap), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 386
- [im: `coders/rgb.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/rgb.c)
