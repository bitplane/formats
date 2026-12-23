---
id: os-2-boot-logo
name: "OS/2 Boot Logo"
also_known_as: []
kinds: ["raster"]
extensions: ["lgo"]
mime_types: []
platforms: ["OS/2"]
developers: ["IBM"]
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "OS/2 Boot Logo"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["os2BootLogo"]
opened_by: "open tool"
status: researched
needs: []
---

# OS/2 Boot Logo

The picture that OS/2 Warp shows while it starts. It has 16 colours. The system's own file is called `OS2LOGO` and has no extension.

## How to recognise it

There is no signature. The extension is `.lgo` for files that are not in use.

Names other tools give it: `deark: os2bootlogo`.

## Versions and variants

| System | Size | Source |
|---|---|---|
| OS/2 Warp 3 | 640×400 | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OS/2_Boot_Logo) |
| OS/2 Warp 4 | 640×480 | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OS/2_Boot_Logo) |

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| [PMView Pro](https://pmview-pro.en.softonic.com/) | listed by the ArchiveTeam wiki |
| [PrepLogo](http://cd.textfiles.com/hobbesos29804/disk2/WPSUTIL/PLOGO100.ZIP) (OS/2) | writes only |
| MAKELOGO (OS/2) | writes only; on IBM's Developer Connection CDs |
| [GBM](http://heikon.home.tlink.de/) and [BMP2LOGO](http://cd.textfiles.com/hobbesos29804/disk1/GRAPHICS/BMP2LOGO.ZIP) | write only, and need MAKELOGO |
| [lgoproc](https://kannegieser.net/veit/programm/index_e.htm) | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from IBM. The ArchiveTeam wiki has a description.

## Samples

- [PrepLogo](http://cd.textfiles.com/hobbesos29804/disk2/WPSUTIL/PLOGO100.ZIP) → logos.zip
  - [WARPLOGO.ZIP](http://cd.textfiles.com/hobbesos29804/disk2/SYSUTIL/WARPLOGO.ZIP) - Older version of the above?
- <http://www.altsan.org/os2/graphics/index.html>
- [os2logo](http://www.oldzipsarchive.dreamhosters.com/os-2/warp4-1.dsk/os2logo) ([archived copy](https://web.archive.org/web/20191229194721/https://oldzipsarchive.dreamhosters.com/os-2/warp4-1.dsk/os2logo))
- [dexvert samples: os2BootLogo](https://sembiance.com/fileFormatSamples/image/os2BootLogo/)

## Original software

None recorded yet.

## Related formats

- [LSS16](../l/lss16.md): the start picture of another boot program, also with 16 colours

## Technical specification

The file begins with eight numbers of 4 bytes: the place and the length of each of the four colour planes. Every plane is packed with EXEPACK2, which OS/2 also uses for programs.

There is no palette in the file. The program GBM uses these colours: `000000`, `000080`, `008000`, `008080`, `800000`, `800080`, `808000`, `808080`, `CCCCCC`, `0000FF`, `00FF00`, `00FFFF`, `FF0000`, `FF00FF`, `FFFF00`, `FFFFFF`.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/OS/2_Boot_Logo>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OS/2_Boot_Logo), CC0
- [deark: `modules/os2bootlogo.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/os2bootlogo.c)
