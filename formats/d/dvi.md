---
id: dvi
name: "DVI"
also_known_as: []
kinds: ["raster"]
extensions: ["dvi", "imr", "img", "imb", "imy", "imi", "imq", "imm", "ima", "imc", "i8", "i16", "cmy", "cmi", "cmq", "c16"]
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
opened_by: "nothing found"
status: researched
needs: ["specification", "samples", "original software", "reverse engineering"]
---

# DVI

DVI (Digital Video Interactive) was a system for video, sound and still pictures on PCs with special hardware. It began at RCA's laboratories in 1984, passed to GE, and was sold to Intel in 1988. Still pictures are stored with one file for each colour channel.

## How to recognise it

The extension tells which part of the picture a file holds; see below. According to the Encyclopedia of Graphics File Formats, still pictures start with the characters `VIM`, and other DVI files with `VDVI`.

## Versions and variants

The header has a version number, which is 1. Older files can have a header size of 1 instead of 12.

## What opens it

No open reader for the full picture was found.

## Documentation

- [Intel DVI File Format Summary](https://www.fileformat.info/format/dvi/egff.htm), Encyclopedia of Graphics File Formats. Intel's own specification was on the book's CD-ROM
- [Digital Video Interactive](https://en.wikipedia.org/wiki/Digital_Video_Interactive) on Wikipedia

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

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
- <https://www.fileformat.info/format/dvi/egff.htm>
- [Encyclopedia of Graphics File Formats: Intel DVI](https://www.fileformat.info/format/dvi/egff.htm)
