---
id: stop-press-canvas
name: "Stop Press Canvas"
also_known_as: []
kinds: ["raster"]
extensions: ["spc"]
mime_types: []
platforms: ["Amstrad CPC"]
developers: []
first_released: "~1987"
date_basis: "estimate, with a sourced limit of <=1996"
registry_ids:
  just_solve: "Stop Press Canvas"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# Stop Press Canvas

Stop Press Canvas (extension .spc) is an uncompressed fixed-size monochrome raster image format, originally associated with the Stop Press graphics package for Amstrad PCW computers.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

## Documentation

- Notes: MakeSPC source (writer)

### More links

- [SP2BMSEA.COM](https://www.seasip.info/Cpm/software/sp2bmsea.com), a CP/M / DOS self-extracting archive containing SPC2BMP (compiled programs and source code), which converts this format to [BMP](../b/bmp.md). (Archive can be unpacked with [PMA](https://fileformats.archiveteam.org/wiki/PMA) / [LHA](https://fileformats.archiveteam.org/wiki/LHA) tools.)
- <http://oliwright.pythonanywhere.com/> - converts other image files to SPC format

## Samples

None recorded yet.

## Original software

- MakeSPC; not stated; source code
- Where: no copy found by title on archive.org
- Best starting point available: a program that writes it
- Remark: third party's writer

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format description

From [John Elliott](https://fileformats.archiveteam.org/wiki/User:John_e)'s SPC2BMP source code (August 1996):

SPC format:

SPC describes a black-and-white picture, 720 pixels across by 256 down. The aspect ratio is similar to the 640x200 CGA mode.  The file is stored as 32 blocks of 720 bytes.

Within each block, eight lines are stored, interleaved. The top line is in bytes 0,8,16,...; the second in bytes 1,9,17,... and so on.

SPC files work from top to bottom and left to right.

(This is essentially the [in-memory format of the PCW screen](https://github.com/Zigazou/amstrad-pcw-technical-info/blob/master/video-memory/README.md).)

### Examples

- [joyce-z80-2.1.10.tar.gz](https://www.seasip.info/Unix/Joyce/joyce-z80-2.1.10.tar.gz) - the source code for the Z80 utilities for the Joyce PCW emulator - includes "joyce.spc".

## Open questions and notes

- MakeSPC writes these files but nothing found reads them
- the header is documented by that source
- writer source (MakeSPC) exists, so the layout can be read from it

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Stop_Press_Canvas>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Stop_Press_Canvas), CC0
- <https://github.com/OliWright/MakeSPC> data/p3/obtain/hits.json
