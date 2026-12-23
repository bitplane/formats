---
id: olpc-565
name: "OLPC 565"
also_known_as: []
kinds: ["raster"]
extensions: ["565"]
mime_types: []
platforms: []
developers: ["One Laptop per Child"]
first_released: "<=2007"
date_basis: "sourced"
registry_ids:
  just_solve: "OLPC 565"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["olpc565"]
opened_by: "open tool"
status: researched
needs: []
---

# OLPC 565

Small pictures that the laptop of the One Laptop per Child project shows while it starts. They belong to its start-up software, Open Firmware. Its makers invented the format because they found no other for this kind of pixel.

## How to recognise it

Begins with the text `C565`. The extension is `.565`.

Names other tools give it: `OLPC 565 bitmap`, `OLPC firmware icon image data`, `deark: olpc565`.

## Versions and variants

There is only one.

## What opens it

| Program | What it does |
|---|---|
| Open Firmware (Forth) | the owner's own: `bmp24rgb565.fth` and `rgb565bmp24.fth` convert from and to BMP |
| deark | decodes the picture |
| wuimg | decodes the picture |
| [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor_Desktop) | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [README of the pictures](https://github.com/openbios/openfirmware/blob/master/cpu/x86/pc/olpc/images/README), Open Firmware: the full description

## Samples

- [Files from Open Firmware source code](http://code.coreboot.org/p/openfirmware/source/tree/HEAD/cpu/x86/pc/olpc/images)
- [dexvert samples: olpc565](https://sembiance.com/fileFormatSamples/image/olpc565/)

## Original software

None recorded yet.

## Related formats

- [BMP](../b/bmp.md): the converter works from it

## Technical specification

From Open Firmware. The header has 8 bytes: `C565`, the width and the height (2 bytes each, little-endian). Then come the pixels, 2 bytes each and little-endian, with 5 bits for red, 6 for green and 5 for blue. Nothing is packed.

## Open questions and notes

- The OLPC wiki asks for a password, so its page on Open Firmware was not read.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/OLPC_565>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OLPC_565), CC0
- [dexvert: `src/format/image/olpc565.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/olpc565.js)
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- <https://github.com/openbios/openfirmware/blob/master/cpu/x86/pc/olpc/images/README>
