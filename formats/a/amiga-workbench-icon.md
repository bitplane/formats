---
id: amiga-workbench-icon
name: "Amiga Workbench icon"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["info"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "Amiga Workbench icon"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["info"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# Amiga Workbench icon

Amiga Workbench icon is a family of unnecessarily-complicated icon formats used on Amiga computers.

This article describes the original format (sometimes called "Old Style icon", or something to that effect). For information specific to the newer formats, refer to [NewIcons](../n/newicons.md) and [GlowIcons](../g/glowicons.md).

An icon file is typically located alongside the file to which it is associated. For example, a file named `foo.bar.info` would be associated with the file named `foo.bar`.

Most files contain a second image, to be displayed when the icon is selected.

## How to recognise it

Files begin with bytes `0xE3 0x10`. But make sure the file is not actually in [NewIcons](../n/newicons.md) or [GlowIcons](../g/glowicons.md) format, which have the same signature.

Names other tools give it: `Amiga Workbench project icon`, `Format: Amiga Icon Format`, `deark: amigaicon (Amiga Workbench Icon)`, `Amiga icon :info:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads |
| RECOIL | decodes the picture |
| deark | decodes the picture |
| netpbm infotopam | decodes the picture |
| abydosconvert | decodes the picture |
| XnView | named in its format list, depth unknown |
| paintDotNet (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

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
- <http://krashan.ppa.pl/articles/amigaicons/>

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

Not written yet.

What the ArchiveTeam wiki says:

### Color format

Icons in the original format usually have 4 colors. The actual colors displayed depend on the user's Workbench palette.

The number of colors can apparently be any power of 2, but this is of limited usefulness, because no palette is stored in the file. Some variant formats do use more than 4 colors.

8-color icons often use the palette from the third-party MagicWB software.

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
- `sources/p3/plug/amigainfo` (survey file; public link needed) (pillow_plugin.py)
