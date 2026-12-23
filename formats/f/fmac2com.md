---
id: fmac2com
name: "FMAC2COM"
also_known_as: []
kinds: ["raster"]
extensions: ["com"]
mime_types: []
platforms: ["DOS"]
developers: ["Keith P. Graham"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "FMAC2COM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# FMAC2COM

FMAC2COM is a DOS utility that converts a [MacPaint](../m/macpaint.md) image file to a [COM](https://fileformats.archiveteam.org/wiki/DOS_executable_(.com)) file that, when executed, displays the image in a bare-bones viewer. It was developed by Keith P. Graham.

The COM file remains sort-of compatible with MacPaint format, though most software that supports MacPaint format will reject the files.

## How to recognise it

The first 640 bytes of the file are probably always the same, except for the bytes at offset 3 and 4, and the byte at offset 408 as noted above.

For example, ASCII "`$KPG PC-ROCKLAND BBS`" appears at offset 26.

## Versions and variants

The ArchiveTeam wiki tells several versions of the program apart by the byte at offset 408.

## What opens it

| Program | What it does |
|---|---|
| the file itself, on DOS | shows its picture |
| Netpbm `macptopbm` | may read it as a MacPaint picture; not checked |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [BROOKE.LZH](http://cd.textfiles.com/hof91/GAMEGIF/BROOKE.LZH) → BROOKE.COM
- [DISK1001.ZIP](http://cd.textfiles.com/pcsig12/GRA/DISK1001.ZIP) → EXAMPLE.MAC
- [PCLEAG.com](https://discmaster.textfiles.com/browse/12838/aol-file-protocol-4400-901-to-1100.zip/AOLDLs/PC%20Staff%20Library/PC%20LINK%20EXTENDED%20ASCII%20GRAPHICS/PCLEAG.com) → EXTASCII.COM

## Original software

None recorded yet.

## Related formats

- [MacPaint](../m/macpaint.md): the picture inside

## Technical specification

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
