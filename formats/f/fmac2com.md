---
id: fmac2com
name: "FMAC2COM"
also_known_as: []
kinds: ["raster"]
extensions: ["com"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "FMAC2COM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# FMAC2COM

FMAC2COM is a DOS utility that converts a [MacPaint](../m/macpaint.md) image file to a [COM](https://fileformats.archiveteam.org/wiki/DOS_executable_(.com)) file that, when executed, displays the image in a bare-bones viewer. It was developed by Keith P. Graham.

The COM file remains sort-of compatible with MacPaint format, though most software that supports MacPaint format will reject the files.

## How to recognise it

The first 640 bytes of the file are probably always the same, except for the bytes at offset 3 and 4, and the byte at offset 408 as noted above.

For example, ASCII "`$KPG PC-ROCKLAND BBS`" appears at offset 26.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| netpbm macptopbm | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- FMAC2COM
  - [FMAC2COM.ZIP](http://cd.textfiles.com/simtel/simtel9510/disk1/DISC1/MAC/FMAC2COM.ZIP) - 0x18 variant
  - [fmac2com.arc](http://cd.textfiles.com/simtel/simtel9211/msdos/mac/fmac2com.arc) - 0x18 variant
  - [FMAC2COM.ZIP](http://cd.textfiles.com/nightowl/carrs/010B/FMAC2COM.ZIP) - 0x10 variant
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm) - Use a command similar to "`macptopbm -extraskip 128 input.com > output.pbm`". Expect a warning about the version number.
- [deark](https://entropymine.com/deark/)

## Documentation

None found yet.

## Samples

- [BROOKE.LZH](http://cd.textfiles.com/hof91/GAMEGIF/BROOKE.LZH) → BROOKE.COM
- [DISK1001.ZIP](http://cd.textfiles.com/pcsig12/GRA/DISK1001.ZIP) → EXAMPLE.MAC
- [PCLEAG.com](https://discmaster.textfiles.com/browse/12838/aol-file-protocol-4400-901-to-1100.zip/AOLDLs/PC%20Staff%20Library/PC%20LINK%20EXTENDED%20ASCII%20GRAPHICS/PCLEAG.com) → EXTASCII.COM

## Original software

None recorded yet.

## Related formats

- [ICE (executable compression)](https://fileformats.archiveteam.org/wiki/ICE_(executable_compression)), for other software by the same author

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

FMAC2COM works by replacing the first 640 bytes of the MacPaint file with an image viewer. It assumes the MacPaint file starts with a [MacBinary](https://fileformats.archiveteam.org/wiki/MacBinary) header.

There was probably only one version of FMAC2COM, but there seem to be two widely-distributed variants of it, which differ by only a single bit. In the FMAC2COM.COM file, the byte at offset 411 is sometimes 0x10, and sometimes 0x18. It appears at offset 408 in the generated COM files. Best guess is the 0x18 variant is the original, just because the 0x10 variant is usually found without the documentation file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FMAC2COM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FMAC2COM), CC0
- <https://netpbm.sourceforge.net/doc/macptopbm.html>
