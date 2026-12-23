---
id: abekas-yuv
name: "Abekas YUV"
also_known_as: ["Diskus YUV"]
kinds: ["raster"]
extensions: ["yuv"]
mime_types: []
platforms: ["Abekas A60 and A64 digital disk recorders"]
developers: ["Abekas Video Systems"]
first_released: "~1987"
date_basis: "estimate, with a sourced limit of <=1987"
registry_ids:
  just_solve: "Abekas YUV"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Abekas YUV

Raw frames from the Abekas A60 and A64, digital disk recorders used in television work in the 1980s. The file is the recorder's own data with no header, so the size has to be known. The colour is at half the resolution of the brightness.

Other raw YUV files also use `.yuv`; see [YUV](../y/yuv.md).

## How to recognise it

There is no signature or header. A full frame is 720 × 486 pixels on 525-line systems and 720 × 576 on 625-line systems, two bytes per pixel, so files of 699,840 or 829,440 bytes are likely.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 525 lines | 1987 | 720 × 486, in two fields of 243 lines | [Abekas manual](https://archive.decromancer.ca/bitsavers.org/pdf/abekas/Abekas_A60_A64_Digital_Disk_Recorder_Preliminary_Interface_Manual_Aug87.pdf) |
| 625 lines | 1987 | 720 × 576, in two fields of 288 lines | as above |
| SCSI form | 1987 | The same data with sync codes and line numbers added | as above |

## What opens it

| Program | What it does |
|---|---|
| netpbm yuvtoppm | decodes the picture; the size must be given |
| netpbm ppmtoyuv | writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Abekas A60/A64 Preliminary Interface Manual](https://archive.decromancer.ca/bitsavers.org/pdf/abekas/Abekas_A60_A64_Digital_Disk_Recorder_Preliminary_Interface_Manual_Aug87.pdf), August 1987, with example conversion programs in C

### More links

- [ppmtoyuv manual](http://netpbm.sourceforge.net/doc/ppmtoyuv.html)
- [YUV format discussion](http://www.sunrayimage.com/yuvformat.html)
- [YUV pixel formats](http://www.fourcc.org/yuv.php)

## Samples

- [Some example YUV files](http://www.sunrayimage.com/examples.html) (qcif format), 6 frame animations

## Original software

None recorded yet.

## Related formats

- [YUV](../y/yuv.md): the general name for raw files of this kind
- [Raw bitmap](../r/raw-bitmap.md)

## Technical specification

From netpbm's ppmtoyuv page and the Abekas manual. Rows run from the top down and pixels from left to right. Every two pixels take four bytes: U, Y of the left pixel, V, Y of the right pixel. Y is offset by 16; U and V are centred on 128. The manual calls the sampling 4:2:2. Netpbm averages U and V over neighbouring pixels, with the left pixel of the pair counting double.

## Open questions and notes

- The manual gives `0x5A000` (368,640) bytes per field for 525 lines, which counts blanking lines, not only the 243 visible ones.
- The survey's date of about 1983 had no source; the earliest found is the 1987 manual, which netpbm's program also credits.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Abekas_YUV), CC0
- [netpbm: yuvtoppm](https://netpbm.sourceforge.net/doc/yuvtoppm.html)
- [netpbm: ppmtoyuv](https://netpbm.sourceforge.net/doc/ppmtoyuv.html)
- [Abekas A60/A64 Preliminary Interface Manual, August 1987](https://archive.decromancer.ca/bitsavers.org/pdf/abekas/Abekas_A60_A64_Digital_Disk_Recorder_Preliminary_Interface_Manual_Aug87.pdf)
