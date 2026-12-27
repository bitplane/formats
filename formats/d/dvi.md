---
id: dvi
name: "DVI"
also_known_as: []
kinds: ["raster"]
extensions: ["dvi", "imr", "img", "imb", "imy", "imi", "imq", "imm", "ima", "imc", "i8", "i16", "cmy", "cmi", "cmq", "c16", "imv", "imu", "cmv", "cmu"]
mime_types: []
platforms: ["DOS", "Windows", "OS/2"]
developers: ["RCA", "GE", "Intel"]
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "DVI"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# DVI

DVI (Digital Video Interactive) was a system for video, sound and still pictures on PCs with special hardware. It began at RCA's laboratories in 1984, passed to GE, and was sold to Intel in 1988. Still pictures are often stored with one file for each colour channel.

## How to recognise it

The extension tells which part of the picture a file holds; see below. Intel's specification gives the numbers at the start as `VIM ` for still pictures (0x56494D20) and `VDVI` for other DVI files (0x56445649). Numbers are stored with the low byte first, so a file starts with these letters backwards: ` MIV` or `IVDV`.

## Versions and variants

- Still pictures have a head of their own, with the version number 5. In a normal picture Y, V and U are in three files, and V and U have a quarter of the width and height. In a 24-bit picture all three have the full size
- Newer files for films, sound and pictures start with `VDVI`. Their head has the version number 1. Older files of this kind can have a header size of 1 instead of 12. See [Intel DVI AVSS](../i/intel-avss-dvi.md)

## What opens it

No open reader for the full picture was found. The pictures were made and shown with Intel's software for the DVI boards.

## Documentation

- [Appendix F, DVI Multimedia File Format](https://archive.org/download/EncyclopediaOfGraphicsFileFormatsCompanionCd-rom/GFF_CD.ISO/FORMATS%2FINTDVI%2FSPEC%2FAPPENDF.TXT): Intel's own specification, as plain text. It is on the [CD-ROM of the Encyclopedia of Graphics File Formats](https://archive.org/details/EncyclopediaOfGraphicsFileFormatsCompanionCd-rom), 1994, in the folder `FORMATS/INTDVI/SPEC`, also as a Word file. The drawings are missing in the text
- [Intel DVI File Format Summary](https://www.fileformat.info/format/dvi/egff.htm), Encyclopedia of Graphics File Formats
- [Digital Video Interactive](https://en.wikipedia.org/wiki/Digital_Video_Interactive) on Wikipedia

## Samples

None recorded yet.

## Original software

- [Disks for IBM's ActionMedia II board](https://ardent-tool.com/video/ActionMedia.html): drivers of version 2.12.22 for Windows 3.1 (`am2win.zip`) and for OS/2 1.3 and 2.0 (`am2os2.zip`), and older ones of version 1.2
- [AVS to AVI File Converter](https://ardent-tool.com/video/avsavi.txt) X1.01 by Intel, for Windows, on the same page: turns some `.avs` films into AVI

None of them was opened for this page. IBM also sold an [ActionMedia II Developer's Toolkit](https://ardent-tool.com/video/291-594.txt), announced on 17 October 1991, with sample source code in C, a technical manual and tools for `.avs` files. No copy of it was found.

## Related formats

- [Intel DVI AVSS](../i/intel-avss-dvi.md): the newer file for films

## Technical specification

From Intel's Appendix F. The head of a still picture has 60 bytes. Numbers have the low byte first. The places were worked out from the sizes of the fields.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | 0x56494D20 |
| 4 | 2 | size of the head |
| 6 | 2 | version, 5 |
| 8 | 4 | place of a note, 0 if there is none |
| 12 | 4 | not used |
| 16 | 2 | width |
| 18 | 2 | height |
| 20 | 2 | bits for a pixel, 8 or 16 |
| 22 | 2 | way of packing, 0 if not packed |
| 24 | 4 | place of the picture data |
| 28 | 2 | `ImClutCnt`, not used |
| 30 | 2 | `ImClutBits`, not used |
| 32 | 4 | place of a colour table. If it is not 0, Intel's software can't use the file |
| 36 | 4 | place of data of the program, not used |
| 40 | 4 | size of this data, not used |
| 44 | 4 | size of the picture data |
| 48 | 2 | `ImColor`, not used |
| 50 | 2 | `ImPlane`, not used |
| 52 | 8 | free |

The rows start at the top and have no filling bytes. Ways of packing are 128 and 129 for `.cmy`, `.cmv` and `.cmu`, and 1 or 2 for `.c16`. How the packing works is in an Appendix C, which is not on the CD-ROM.

What the ArchiveTeam wiki says:

### File extensions

DVI files come in a number of different extensions depending on their contents.

#### For image files

- .IMR 	Red channel
- .IMG 	Green channel
- .IMB 	Blue channel
- .IMY 	Y luminance channel
- .IMI 	I color channel
- .IMQ 	Q color channel
- .IMM 	Monochrome or gray scale
- .IMA 	Alpha channel
- .IMC 	Color map
- .I8 	Device-dependent data
- .I16 	Device-dependent uncompressed 16-bit data
- .CMY 	Y luminance channel (compressed 8-bit)
- .CMI 	I color channel (compressed 8-bit)
- .CMQ 	Q color channel (compressed 8-bit)
- .C16 	Device-dependent data (compressed 16-bit)

### Format description

- [Intel DVI File Format Summary](https://www.fileformat.info/format/dvi/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Open questions and notes

- Intel DVI still-image files (.IMR .IMG .IMB and others)
- a published specification exists, so this is a reader to write and not a puzzle

## Sources

- Date: <https://www.wikidata.org/wiki/Q4037356>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DVI), CC0
- [Encyclopedia of Graphics File Formats: Intel DVI](https://www.fileformat.info/format/dvi/egff.htm)
- [Appendix F, DVI Multimedia File Format](https://archive.org/download/EncyclopediaOfGraphicsFileFormatsCompanionCd-rom/GFF_CD.ISO/FORMATS%2FINTDVI%2FSPEC%2FAPPENDF.TXT), Intel
- [ActionMedia II page of ardent-tool.com](https://ardent-tool.com/video/ActionMedia.html), with IBM's announcement letters
