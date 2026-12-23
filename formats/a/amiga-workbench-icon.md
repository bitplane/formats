---
id: amiga-workbench-icon
name: "Amiga Workbench icon"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["info"]
mime_types: []
platforms: ["Amiga"]
developers: ["Commodore"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "Amiga Workbench icon"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["info"]
opened_by: "library"
status: researched
needs: []
---

# Amiga Workbench icon

Amiga Workbench icon is a family of icon formats used on Amiga computers.

This article describes the original format (sometimes called "Old Style icon", or something to that effect). For information specific to the newer formats, refer to [NewIcons](../n/newicons.md) and [GlowIcons](../g/glowicons.md).

An icon file is typically located alongside the file to which it is associated. For example, a file named `foo.bar.info` would be associated with the file named `foo.bar`.

Most files contain a second image, to be displayed when the icon is selected.

## How to recognise it

Files begin with bytes `0xE3 0x10`. But make sure the file is not actually in [NewIcons](../n/newicons.md) or [GlowIcons](../g/glowicons.md) format, which have the same signature.

Names other tools give it: `Amiga Workbench project icon`, `Format: Amiga Icon Format`, `deark: amigaicon (Amiga Workbench Icon)`, `Amiga icon :info:`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Old style (OS 1.x) | 1985 | Usually four colours; no palette in the file | [Amiga icon formats](http://www.evillabs.net/index.php/Amiga_Icon_Formats) |
| Old style (OS 2.x) | not found | Marked by a value of 1 in the header; more data for windows at the end | as above |
| [NewIcons](../n/newicons.md) | not found | Pictures with a palette, stored as text in the list of tool types | as above |
| [GlowIcons](../g/glowicons.md) (OS 3.5) | not found | An IFF block after the old icon | as above |

## What opens it

| Program | What it does |
|---|---|
| [amigainfo](https://pypi.org/project/amigainfo/) (Pillow plugin) | reads and writes |
| RECOIL | decodes the picture |
| deark | decodes the picture |
| netpbm infotopam | decodes the picture |
| abydosconvert | decodes the picture |
| XnView | named in its format list, depth unknown |
| paintDotNet (run by dexvert, win7) | another old program |
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): infotopam
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [deark](https://entropymine.com/deark/)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [abydos](http://snisurset.net/code/abydos/)
- [python amigainfo](https://bitplane.net/dev/python/amigainfo/)
- [javascript library used by dpaint.js](https://github.com/steffest/Amiga-Icon-converter)

## Documentation

- <http://www.evillabs.net/index.php/Amiga_Icon_Formats>

### More links

- [Workbench (AmigaOS)](https://en.wikipedia.org/wiki/Workbench_%28AmigaOS%29)
- [MagicWB](https://en.wikipedia.org/wiki/MagicWB)
- <http://gega.homelinux.net/AmigaDevDocs/lib_14.html>
- [AmigaOS Documentation Wiki: Icon Library](http://wiki.amigaos.net/wiki/Icon_Library)
- [Ralf Steines' (unreleased) infotoppm](http://hippie2000.back2roots.org/#infotoppm) - manpage may have useful information

## Samples

- <http://aminet.net/pix/icon> - has icons in various formats
- <http://zapatopi.net/icon/> - in the .lha files
- [cd.textfiles.com](http://cd.textfiles.com/directory.html) - the Amiga CDs have lots of .info files
- [most of the .info files](https://github.com/bitplane/amiga-info-test-files)
- [test data for each type](https://github.com/bitplane/amigainfo/tree/master/tests/test-icons)
- [dexvert samples: info](https://sembiance.com/fileFormatSamples/image/info/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From Dirk Stöcker's description of 2002. Numbers are big-endian. The file is mostly a copy of the system's structures in memory, so many fields mean nothing.

- 78-byte header: `E3 10`, version 1, the size of the icon, its type (1 disk, 2 drawer, 3 program, 4 project, 5 trashcan), its place on the screen, the memory a program needs, and marks that say which of the following parts are there
- window data, for disks and drawers
- the first picture and, if there is one, the picture for the selected state, as bit planes
- texts: the program that opens the file, and the list of tool types. Each text has its length in front.

## Open questions and notes

- the plugin registers opening only
- every image in the icon becomes a frame

## Sources

- Date: <https://en.wikipedia.org/wiki/Workbench_(AmigaOS)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Amiga_Workbench_icon), CC0
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) (decoder source; formats.xml entry)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 21
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/info.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/info.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 41
- [Amiga icon formats](http://www.evillabs.net/index.php/Amiga_Icon_Formats), Dirk Stöcker, 17 February 2002
- [amigainfo](https://bitplane.net/dev/python/amigainfo/): Python library with a Pillow plugin
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Amiga Workbench icon`, from 340 files
