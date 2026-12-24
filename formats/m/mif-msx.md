---
id: mif-msx
name: "MIF (MSX)"
also_known_as: ["MSX Interchange Format"]
kinds: ["raster"]
extensions: ["mif"]
mime_types: []
platforms: ["MSX2", "MSX2+"]
developers: []
first_released: "<=1996"
date_basis: "sourced"
registry_ids:
  just_solve: "MIF (MSX)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["msxInterchangeFormat"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# MIF (MSX)

A packed picture format for MSX2 and MSX2+ computers. It belongs to a package called MIF Tools.

## How to recognise it

There is no signature. The first byte gives the screen mode: 0 to 9, or 16 and up for interlaced pictures. The extension is `.mif`, which several other formats use too.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture in all the screen modes below |
| MIF2BMP | old converter for DOS |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [An answer about .MIF](https://www.faq.msxnet.org/suffix.html) in the MSX FAQ's list of file extensions: what the package is and does, but no layout.

RECOIL's source is the only description of the layout that was found.

## Samples

- [mifui2.1.zip](http://www.msx.org/download/download/2013/12/mifui2.1.zip) → samples/*.mif
- [dexvert samples: msxInterchangeFormat](https://sembiance.com/fileFormatSamples/image/msxInterchangeFormat/)

## Original software

- [MIF package 2.1](http://www.msx.org/downloads/mif-package-v21). The site does not allow automatic visits, so this link was not checked. The ArchiveTeam wiki thinks that it only writes the format.
- [MIF2BMP.EXE](http://www.geocities.ws/SiliconValley/Vista/2653/mif2bmp.zip) ([archived copy](https://web.archive.org/web/20151028190326/http://www.geocities.ws/SiliconValley/Vista/2653/mif2bmp.zip)) for DOS: only reads

According to the [MSX FAQ](https://www.faq.msxnet.org/suffix.html) the package has a converter for MSX-DOS and viewers with their source code. The converter also reads `.sc?` and `.sr?` files with their colours. The package was sold, but the viewers and MIF2BMP.EXE could be copied freely.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | screen mode: 0 = screen 5, 1 = 6, 2 = 7, 3 = 8, 4 = 10, 5 = 12, 8 = 2, 9 = 3. 16 to 21 are 0 to 5 interlaced: two pictures, one after the other |
| 1 | 1 | not used by RECOIL |
| 2 | 32 | 16 colours; left out in modes 3 and 5, and in 19 and 21 |
| 34, or 2 | | packed pixels |

The packing is a kind of LZW. Bits are read from the highest down.

- Every step gets a number, counted from 0. For each one the reader keeps the place where its output starts.
- A 1 bit is followed by a plain byte (8 bits).
- A 0 bit is followed by the number of an earlier step. Its output is repeated, together with one more byte: the first one of the step after it. If that byte is only just being written, it is the first byte of the copy.
- The number has 2 bits at first. It gets one bit more as soon as the count of steps, the present one included, reaches 4, 8, 16 and so on.
- If the number is that of the present step, there is no output. All numbers are forgotten, the next step is 0 again, and numbers have 2 bits.

The unpacked size is 27,136 bytes for screens 5 and 6, 54,272 for 7, 8, 10 and 12, 14,336 for 2 and 1,536 for 3, and twice as much if interlaced. After the picture come a 0 bit and a number above the count of steps.

## Open questions and notes

- The MSX FAQ says that the format also covers the screen modes of the GFX9000, a video card for the MSX. RECOIL has no numbers for these.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MIF_(MSX)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MIF_(MSX)), CC0
- [recoil: `recoil.fu` line 8425](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8425)
- [An answer about .MIF](https://www.faq.msxnet.org/suffix.html)
