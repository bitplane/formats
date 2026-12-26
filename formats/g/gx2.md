---
id: gx2
name: "GX2"
also_known_as: []
kinds: ["raster"]
extensions: ["gx2"]
mime_types: []
platforms: ["DOS"]
developers: ["Brightbill-Roberts and Company"]
first_released: "<=1988"
date_basis: "sourced"
registry_ids:
  just_solve: "GX2"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gx2"]
opened_by: "open tool"
status: researched
needs: ["documentation"]
---

# GX2

GX2 is the later picture format of Show Partner F/X, a program for slide shows on DOS.

## How to recognise it

GX2 files begin with ASCII "`GX2`" and a byte `01`. The letters `SPFX` follow at offset 18.

Names other tools give it: `GX2 bitmap`.

## Versions and variants

The games of Interactive Girls use GX2 pictures inside `.slb` and `.m3` files. Such a file starts with four zero bytes. A list of 4-byte offsets follows, low byte first, up to the place where the first entry starts; the last offset is the end of the last entry. Most entries are whole GX2 files. Others hold data, such as scripts in text that start with `|~`.

## What opens it

| Program | What it does |
|---|---|
| abydos | decodes the picture; marked "Yes" on its own list |
| [Engie File Converter](https://github.com/Nyerguds/EngieFileConverter) | reads and writes 8-bit pictures; reads the `.slb` and `.m3` files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GX2FILE.ZIP](ftp://ftp.oldskool.org/pub/misc/Software/Graphics/Presentation/Show%20Partner%20FX/GX2FILE.ZIP), with the makers' description `GX2SPEC.DOC` (not opened)
- [Engie File Converter: `FileImgIgcGx2.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Xtra/FileImgIgcGx2.cs), with [`IgcBitmaskCompression.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileData/IGC/IgcBitmaskCompression.cs), [`RleCompression.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileData/RleCompression.cs) and, for the `.slb` files, [`FileFramesIgcSlb.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Xtra/FileFramesIgcSlb.cs): source of a reader and writer

## Samples

- [SOM: A Technology for Language Independent Objects (1991-10-28)](https://hobbesarchive.com/Home/Download?path=/Hobbes/pub/os2/dev/info/presentations/SOMLanguageIndependent_1991-10-28.zip)
- [OS/2 2.1 Features Presentations (1993-05-09)](https://hobbesarchive.com/Home/Download?path=/Hobbes/pub/os2/info/marketing/OS2_2-1_Features_1993-05-09.zip)
- [LAN Intensive Care Utilities Demo (1994-10-28)](https://hobbesarchive.com/Home/Download?path=/Hobbes/pub/dos/apps/toys/LANIntensiveCare_Demo_1994-10-28.zip)
- [dexvert samples: gx2](https://sembiance.com/fileFormatSamples/image/gx2/)

## Original software

- [Show Partner F/X 3.2](https://winworldpc.com/product/show-partner) (1988, DOS) at WinWorld, with a manual. It was not opened for this page
- [Show Partner F/X](http://web.archive.org/web/20021101154759/http://www.megaiq.com/showpartner/), DOS (2002 archive), and at [oldskool.org](ftp://ftp.oldskool.org/pub/misc/Software/Graphics/Presentation/Show%20Partner%20FX/)

## Related formats

- [GX1](../g/gx1.md): the older format
- [Interactive Girls DMP](../i/interactive-girls-dmp.md): the raw pictures of the same games

## Technical specification

This is the reading of Engie File Converter, made from the files of the Interactive Girls games. The makers' own description, listed above, was not opened. Numbers have their low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `GX2` and `01` |
| 4 | 2 | size of the rest of the header, up to the palette; 25 |
| 6 | 1 | bits per pixel |
| 7 | 2 | width |
| 9 | 2 | height |
| 11 | 2 | shape of a pixel, across; the writer puts 4 |
| 13 | 2 | shape of a pixel, down; the writer puts 3 |
| 15 | 1 | not known; 0 |
| 16 | 2 | size of a second header; 9 |
| 18 | 4 | `SPFX` |
| 22 | 2 | not known; 15 |
| 24 | 1 | not known; 0 |
| 25 | 2 | not known; 2 |
| 27 | 3 each | palette: red, green and blue, 0 to 255, for each colour; none if a pixel has more than 8 bits |
| then | | the pixels, packed |

The pixels are packed twice. To read them:

1. **Runs.** Read a byte. Its low 7 bits are a count. If the top bit is set, the next byte is repeated that many times; if not, that many bytes are copied.
2. **Rows.** The first row of the result is stored whole, one byte for each pixel. Each later row starts with a mask of one bit for each pixel, rounded up to whole bytes, highest bit first. A 1 means that the next byte is the pixel; a 0 means that the pixel is the same as the one above. The new pixels follow the mask.

The reader treats every picture as having one byte for each pixel. How GX2 stores pictures with other depths isn't covered there.

## Open questions and notes

- Engie File Converter gives this format as "Interactive Girls GX2". The letters `GX2` and `SPFX` show that it is the format of Show Partner F/X.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GX2>
- Maker: [Show Partner F/X at WinWorld](https://winworldpc.com/product/show-partner)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GX2), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
