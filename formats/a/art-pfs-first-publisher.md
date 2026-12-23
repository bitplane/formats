---
id: art-pfs-first-publisher
name: "ART (PFS: First Publisher)"
also_known_as: ["PFS First Publisher clip art"]
kinds: ["raster"]
extensions: ["art"]
mime_types: []
platforms: ["DOS"]
developers: ["T/Maker", "Software Publishing Corporation"]
first_released: "<=1986"
date_basis: "sourced"
registry_ids:
  just_solve: "ART (PFS: First Publisher)"
  pronom: []
  wikidata: ["Q28205717"]
  loc: []
  dexvert: ["pfsFirstPublisher"]
opened_by: "library"
status: researched
needs: []
---

# ART (PFS: First Publisher)

ART is a bi-level raster image format used for clip art. It is most notably associated with the DOS versions of PFS:First Publisher, a desktop publishing application by Software Publishing Corporation (SPC).

There is a well-known "standard resolution" ART format, and a rarer "high resolution" format used by most of the ART files included with PFS:First Publisher v3.0.

## How to recognise it

The usual kind has no signature; the first two bytes are almost always zero, and so are bytes 4 and 5. The high-resolution kind starts `FF FF`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Standard resolution | by 1986 | Not packed | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ART_(PFS:_First_Publisher)) |
| High resolution | not found | Resolution in the header, rows packed; most pictures in First Publisher 3.0 use it | as above |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| deark | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

Official software:
- [ClickArt Personal Publisher (at WinWorld)](https://winworldpc.com/product/clickart-personal-publisher/1x)
- [PFS:First Publisher (at WinWorld)](https://winworldpc.com/product/first-publisher/30)
- [Logitech Publisher v1.0 @ archive.org](https://archive.org/details/logipub-10/)
- [Easy Working Desktop Publisher (at WinWorld)](https://winworldpc.com/product/easy-working-desktop-publisher/10)
- Snapshot/Snap2Art - A screen capture utility usually included with the software (write-only)

Other software (Most third-party software likely only supports the standard resolution format.)
- [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy)
- ART2WP - A conversion utility for DOS, by William J. Hinkle
  - v2.1: [art2wp21.zip](http://cd.textfiles.com/californiacollect/his029/art2wp21.zip)
- [ARTCON v1.4](http://cd.textfiles.com/psl/pslv2nv11/WORDS/DOS/GR_TOOLS/ARTCON.ZIP) - A conversion utility for DOS, by Robert Onda
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [ImageMagick: `art.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/art.c), a reader for the standard kind

### More links

- [Software Publishing Corporation](https://en.wikipedia.org/wiki/Software_Publishing_Corporation)
- [T/Maker Company](https://en.wikipedia.org/wiki/T/Maker)
- [OPTIKS](https://discmaster.textfiles.com/view/21317/Hot%20Sound%20&%20Vision.img/hotsv/vision/progs/optics.zip/OPTIKS.DOC) on DiscMaster, from the ArchiveTeam wiki; not checked

## Samples

- <http://cd.textfiles.com/fantaziasampler/CLIPART/ART/>
- <http://cd.textfiles.com/swinnund/disk3/CLIPART/> → 1STPUB3.EXE, ARTFILE?.EXE, ART_FPUB.EXE ([Self-extracting ZIP](https://fileformats.archiveteam.org/wiki/Self-extracting_ZIP) format)
- [dexvert samples: pfsFirstPublisher](https://sembiance.com/fileFormatSamples/image/pfsFirstPublisher/)
- [*.art (champgn.art and computer.art are hi-res)](https://discmaster.textfiles.com/browse/35431/Select%20Demos%20from%20Computer%20Library%20-%201991%20-%20Premiere%20Issue.BIN/pc/sof10000/trial) on DiscMaster, from the ArchiveTeam wiki; not checked
- [PORSCHE.ART](https://discmaster.textfiles.com/view/29984/wbiz0000-0009/wbiz0005.tar/wbiz0005/CLCKART1.ARC/PORSCHE.ART) on DiscMaster, from the ArchiveTeam wiki; not checked
- [FLOWER.ART](https://discmaster.textfiles.com/view/29984/wbiz0000-0009/wbiz0008.tar/wbiz0008/1STPUB-4.ARC/FLOWER.ART) on DiscMaster, from the ArchiveTeam wiki; not checked

## Original software

- [PFS:First Publisher v1.00:  → FPDISK*.ZIP (other FP*.ZIP files may be related)](https://discmaster.textfiles.com/browse/29986/wbiz0020-0029/wbiz0024.tar/wbiz0024) on DiscMaster, from the ArchiveTeam wiki; not checked
- [PFS:First Publisher v2.00:  → 1STPUB-*.ARC](https://discmaster.textfiles.com/browse/29984/wbiz0000-0009/wbiz0008.tar/wbiz0008) on DiscMaster, from the ArchiveTeam wiki; not checked
- [v2.2, Spinnaker licensed](https://discmaster.textfiles.com/browse/33975/PCPRO_1295.ISO/pfs/utils.lib) on DiscMaster, from the ArchiveTeam wiki; not checked

## Related formats

- [AOL ART](../a/art-aol-compressed-image.md): another format with the same extension

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

The earliest confirmed use of ART format is by ClickArt Personal Publisher, by T/Maker Company. ClickArt Personal Publisher was acquired by SPC, and renamed PFS:First Publisher.

SPC also licensed PFS:First Publisher to Logitech, who released it as Logitech Publisher, mainly as part of a package that included a mouse.

SPC later sold its "PFS" family of software to Spinnaker. One of the successors to PFS:First Publisher is Spinnaker's Easy Working Desktop Publisher, a DOS application that uses ART format.

Spinnaker also developed Windows versions of PFS:First Publisher and PFS:Publisher, but they probably don't use ART as a native format. PFS:Publisher includes a licensed version of ART2WP, to convert from ART to other formats.

### Format details

[Information here was derived from various unofficial sources. It was written for the fileformats.archiveteam.org wiki.]

#### Standard resolution format

| Offset | Length | Field name | Details |
|---|---|---|---|
| 0 | 2 | left_edge | Almost always 0. |
| 2 | 2 | right_edge | Width = right_edge minus left_edge. |
| 4 | 2 | top_edge | Almost always 0. |
| 6 | 2 | bottom_edge | Height = bottom_edge minus top_edge. |
| 8 |  | image_data | Uncompressed, with rows padded to the next 2-byte boundary. |

#### High resolution format

| Offset | Length | Field name | Details |
|---|---|---|---|
| 0 | 2 | marker | Always 0xffff. |
| 2 | 2 | x-DPI | Usually 300. |
| 4 | 2 | y-DPI | Usually 300. |
| 6 | 2 | width |  |
| 8 | 2 | height |  |
| 10 | 2 |  | Unknown. Observed to be 0x0001. |
| 12 |  | image_data | Each row is compressed independently with [PackBits](https://fileformats.archiveteam.org/wiki/PackBits). |

After decompression, each row ends with 0, 1, or 2 padding bytes. The number differs by file, with no obvious logic to it; but decoders must figure out the bytes per row somehow. One idea is to decompress the pixels to see how many bytes you get, then divide that by the height.

## Open questions and notes

- ImageMagick reads the first and third numbers but ignores them, so a picture whose left or top edge is not 0 comes out with the wrong size.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ART_(PFS:_First_Publisher)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ART_(PFS:_First_Publisher)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 71
- [dexvert: `src/format/image/pfsFirstPublisher.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pfsFirstPublisher.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 334
- [ImageMagick: `art.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/art.c)
