---
id: abekas-yuv
name: "Abekas YUV"
also_known_as: []
kinds: ["raster"]
extensions: ["yuv"]
mime_types: []
platforms: []
developers: []
first_released: "~1983"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Abekas YUV"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Abekas YUV

Abekas YUV is a raster image file format. Images use the [YUV](../y/yuv.md) color space, and are subsampled.

It is a [raw](../r/raw-bitmap.md) format, storing only the bitmap. It cannot be decoded unless you know, or can figure out, the image dimensions.

Note that there are other YUV image formats that also use the .yuv extension. The Diskus YUV format is apparently the same as the Abekas one, using only raw data for the three color layers and no headers. Apparently "qcif format" is one label for a family of YUV formats, but the format of a particular file can vary in the size of each of the layers and whether they are interlaced or progressive. Quantel raw uncompressed YCbCr (QNT) is another format label.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| netpbm yuvtoppm | decodes the picture: the size must be given, as the file does not hold it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): ppmtoyuv, yuvtoppm
- [YUVTools](http://www.sunrayimage.com/yuvtools.html)

## Documentation

### More links

- [ppmtoyuv manual](http://netpbm.sourceforge.net/doc/ppmtoyuv.html)
- [YUV format discussion](http://www.sunrayimage.com/yuvformat.html)
- [YUV pixel formats](http://www.fourcc.org/yuv.php)

## Samples

- [Some example YUV files](http://www.sunrayimage.com/examples.html) (qcif format), 6 frame animations

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Abekas_YUV), CC0
- `sources/p3/netpbm/yuvtoppm.html` (survey file; public link needed)
