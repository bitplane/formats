---
id: os-2-boot-logo
name: "OS/2 Boot Logo"
also_known_as: []
kinds: ["raster"]
extensions: ["lgo"]
mime_types: []
platforms: ["OS/2"]
developers: []
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "OS/2 Boot Logo"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["os2BootLogo"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# OS/2 Boot Logo

OS/2 Boot Logo is a compressed raster graphics format used for the logo shown when OS/2 Warp operating systems boot. Images are 640×400 (Warp 3), or 640×480 (Warp 4), with 16 colors.

The file used by the operating system is named "OS2LOGO", with no filename extension. Inactive logo files are conventionally given the extension .lgo.

## How to recognise it

Names other tools give it: `deark: os2bootlogo`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: unpacks each colour plane and writes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [PMView Pro](https://pmview-pro.en.softonic.com/)
- [PrepLogo](http://cd.textfiles.com/hobbesos29804/disk2/WPSUTIL/PLOGO100.ZIP) (OS/2 software; write-only)
- MAKELOGO - A utility on the IBM OS/2 Developer Connection CDs, which can create a logo file from raw bitmap files
- [GBM](http://heikon.home.tlink.de/) → GBMLOGO (write-only; requires MAKELOGO)
- [BMP2LOGO.ZIP](http://cd.textfiles.com/hobbesos29804/disk1/GRAPHICS/BMP2LOGO.ZIP) (OS/2 software; write-only; requires MAKELOGO)
- <https://kannegieser.net/veit/programm/index_e.htm> → lgoproc
- [deark](https://entropymine.com/deark/)

## Documentation

None found yet.

## Samples

- [PrepLogo](http://cd.textfiles.com/hobbesos29804/disk2/WPSUTIL/PLOGO100.ZIP) → logos.zip
  - [WARPLOGO.ZIP](http://cd.textfiles.com/hobbesos29804/disk2/SYSUTIL/WARPLOGO.ZIP) - Older version of the above?
- <http://www.altsan.org/os2/graphics/index.html>
- [os2logo](http://www.oldzipsarchive.dreamhosters.com/os-2/warp4-1.dsk/os2logo)
- [dexvert samples: os2BootLogo](https://sembiance.com/fileFormatSamples/image/os2BootLogo/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

The image data is separated into four bit-planes, each of which is compressed with the [EXEPACK2](https://fileformats.archiveteam.org/wiki/EXEPACK2) scheme.

The file begins with a 32-byte header of 8 four-byte integers: the file offset of plane 0, the length of plane 0, the offset of plane 1, the length of plane 1, and so on.

This is the VGA palette used by GBM:
 #000000,#000080,#008000,#008080,#800000,#800080,#808000,#808080,
 #cccccc,#0000ff,#00ff00,#00ffff,#ff0000,#ff00ff,#ffff00,#ffffff

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/OS/2_Boot_Logo>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OS/2_Boot_Logo), CC0
- [deark: `modules/os2bootlogo.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/os2bootlogo.c)
