---
id: pocket-pc-bitmap
name: "Pocket PC Bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["2bp"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "~1996"
date_basis: "sourced"
registry_ids:
  just_solve: "Pocket PC Bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Pocket PC Bitmap

Pocket PC Bitmap (2BP) is a bitmap image format used on early Windows CE devices. It is a 4-tone grayscale format.

Evidently, 2BP is the same as [Windows BMP](../b/bmp.md) v3, except that it has a bit depth of 2. The palette might always contain the grayscale colors {0x00, 0x80, 0xc0, 0xff}.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Netpbm (C, open source) | decodes the picture: bmptopnm reads it, by the wiki; the file is a Windows bitmap with 2 bits a pixel |
| XnView | named in its format list, depth unknown |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): bmptopnm
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

### More links

- [Microsoft article about converting .2bp to .bmp](https://www.betaarchive.com/wiki/index.php?title=Microsoft_KB_Archive/159279)
- [BITMAPINFOHEADER (Windows CE 5.0)](http://msdn.microsoft.com/en-us/library/aa452885.aspx)

## Samples

- <https://github.com/apple-oss-distributions/zip/tree/zip-6/unzip/unzip/wince> → *.2bp

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS calls its own 2bp layout "this library's own"
- not credited

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Pocket_PC_Bitmap>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Pocket_PC_Bitmap), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 351
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/PocketPc2bp`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PocketPc2bp)
