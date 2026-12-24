---
id: graphic-workshop-self-displaying-picture
name: "Graphic Workshop self-displaying picture"
also_known_as: []
kinds: ["raster"]
extensions: ["exe"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Alchemy Mindworks"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "Graphic Workshop self-displaying picture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["graphicWorkshopSelfDisplayingImage"]
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# Graphic Workshop self-displaying picture

Graphic Workshop self-displaying picture is a family of raster graphics formats associated with the Graphic Workshop lines of image processing software from Alchemy Mindworks. 

It is in the form of a [DOS](https://fileformats.archiveteam.org/wiki/MS-DOS_EXE) or [Windows 3.x EXE](https://fileformats.archiveteam.org/wiki/New_Executable) file that displays the image when executed. Quite possibly there are newer formats as well, but more research is needed.

The DOS format was introduced in Graphic Workshop 6.0.

The Windows 3.x format was introduced in Graphic Workshop for Windows 1.1h. Note that Graphic Workshop for Windows also supports the DOS format.

## How to recognise it

Undetermined. For DOS EXE format, a software name like "`GraphicWorkshop 7.0`" or "`GWS/Windows 1.1u`" appears at offset 541.

Names other tools give it: `Graphic Workshop self-displaying picture executable`.

## Versions and variants

| Kind | Since | Source |
|---|---|---|
| DOS | Graphic Workshop 6.0 | ArchiveTeam wiki |
| Windows 3.x | Graphic Workshop for Windows 1.1h | ArchiveTeam wiki |

## What opens it

| Program | What it does |
|---|---|
| the file itself, on DOS or Windows | shows its picture |
| deark | decodes the picture: DOS kind only, plain or packed |
| Graphic Workshop | original program: reads and writes |
| tools that read Windows resources | may find the picture in the Windows kind (ArchiveTeam wiki) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

Various:
DOS EXE:
- [BGI20.ZIP](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/INFO/BGI20.ZIP) → most EXE files
- [INFODSK3.ZIP](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/FINANCE/INFODSK3.ZIP) → most EXE files
- [HERBAGE.ZIP](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/HEALTH/HERBAGE.ZIP) → *.EXE
- [dmenu2.zip](http://cd.textfiles.com/cream05/utility/dmenu2.zip) → DALOGO.EXE
- [MTRCYCLE.ZIP](http://cd.textfiles.com/sv/svplatinum/CDR06/MTRCYCLE.ZIP) → README.EXE
- [Fantazia Fonts 4 U](https://archive.org/details/cdrom-fantaziafonts4u1994) → */PICTURES/*.EXE (files compressed with [PKLITE](https://fileformats.archiveteam.org/wiki/PKLITE))
Windows 3.x EXE:
- [GWSWN11U.ZIP](http://cd.textfiles.com/simtel/simtel9606/WIN3/GRAPHICS/GWSWN11U.ZIP) → gwswn11u.exe → CLICKME*.EXE
- [dexvert samples: graphicWorkshopSelfDisplayingImage](https://sembiance.com/fileFormatSamples/image/graphicWorkshopSelfDisplayingImage/)

## Original software

- [Graphic Workshop 6.0](http://cd.textfiles.com/wildcatgold/graphics/grafwk60.zip) and [7.0f](http://cd.textfiles.com/pdos9606/GRAPHICS/VIEWER/GRFWK70F.ZIP), DOS; write the format
- [Graphic Workshop for Windows 1.1u](http://cd.textfiles.com/simtel/simtel9606/WIN3/GRAPHICS/GWSWN11U.ZIP), Windows 3.x; writes the format
- [Graphic Workshop Professional](https://www.mindworkshop.com/gwspro.html), Windows

## Related formats

- [Graphic Workshop Thumbnail](../g/graphic-workshop-thumbnail.md): by the same makers

## Technical specification

What the ArchiveTeam wiki says:

### Format details

#### Compression scheme

In DOS EXE format, the image data is compressed by default. It uses what appears to be a simple byte-oriented [RLE](https://fileformats.archiveteam.org/wiki/Run-length_encoding) scheme.

To decompress: Read a byte (N), follow the instructions for the corresponding table row, repeat.

| Code byte (N) | Instructions |
|---|---|
| N < 0xc0 | Emit byte N literally. |
| N ≥ 0xc0 | Emit the next byte N−0xc0 times. |

The compression scheme is probably given by the 2-byte integer at offset 531: 1=uncompressed, 2=RLE.

deark reads the DOS kind like this. Offsets count from the start of the program code, which is at 512 in the files above. Numbers have the low byte first.

| Offset | Size | Field |
| ---: | ---: | --- |
| 9 | 2 | place of the pixels, rounded up to a multiple of 16; deark calls this its best guess |
| 11 | 2 + 2 | width, height |
| 15 | 2 | bytes per row of one plane |
| 17 | 2 | bits per pixel, 1 to 8 |
| 19 | 2 | packing |
| 54 | | palette: 2 to the power of the bits per pixel colours, red, green and blue |

With up to 4 bits each row holds one bit plane after another, the lowest bit first. With 5 to 8 bits there is one byte per pixel. Runs can go on from row to row.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Graphic_Workshop_self-displaying_picture>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Graphic_Workshop_self-displaying_picture), CC0
- [deark: `modules/gws.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/gws.c)
