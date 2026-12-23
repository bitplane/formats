---
id: ripscrip-icon
name: "RIPscrip Icon"
also_known_as: ["RIPterm Image"]
kinds: ["icon or cursor"]
extensions: ["icn", "msk", "hot", "bmm", "bmh"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["TeleGrafix Communications"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "RIPscrip Icon"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ripIcon"]
opened_by: "open tool"
status: researched
needs: []
---

# RIPscrip Icon

Small pictures, mostly for buttons, that go with [RIPscrip](../r/ripscrip.md), a language for drawing the screens of bulletin boards (BBS). They were used by the program RIPterm.

## How to recognise it

There is no signature. The extension is `.icn`, and `.msk` and `.hot` for masks and for icons that are being clicked.

Names other tools give it: `deark: ripicon`.

## Versions and variants

| Program | Extensions | What they are | Source |
|---|---|---|---|
| RIPterm 1.x | `.icn`, `.msk`, `.hot` | a format of its own | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RIPscrip_Icon) |
| RIPterm 2.x | `.bmp`, `.bmm`, `.bmh` | Windows [BMP](../b/bmp.md); `.bmm` and `.bmh` probably too | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RIPscrip_Icon) |

## What opens it

| Program | What it does |
|---|---|
| deark | decodes pictures with 16 colours, also several in one file |
| [abydos](http://snisurset.net/code/abydos/) | decodes the picture |
| XnView | in its format list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ripsc154.zip](http://cd.textfiles.com/darkdomain/programs/code/ripsc154.zip) → RIPSCRIP.DOC → "RIPscrip ICON FILE FORMAT SPECIFICATION"

### More links

- [RIPterm 2.20](http://cd.textfiles.com/cavebbsfiles/NET/RT22001.EXE) → SHARWAR.EXE → RIPTERM.DOC
- [RIPscript](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/), from the BBS Documentary Library

## Samples

- [RIPterm 1.54](http://cd.textfiles.com/cavebbsfiles/NET/RIPTM154.EXE) (ICONS directory)
  - [Same as above, with links to individual files](http://ftpmirror.your.org/pub/misc/dos/cavebbs/The%20Cave%20BBS%20File%20Section/MISC/NEWRIP.ZIP-contents/ICONS/)
- [BBS Archives: RIP Art](http://archives.thebbs.org/ra108a.htm)
- <http://cd.textfiles.com/expandin/RIPART/>
- [dexvert samples: ripIcon](https://sembiance.com/fileFormatSamples/image/ripIcon/)

## Original software

- [RIPterm 1.54](http://cd.textfiles.com/cavebbsfiles/NET/RIPTM154.EXE) and [RIPterm 2.20](http://cd.textfiles.com/cavebbsfiles/NET/RT22001.EXE), DOS. Whether they can save icons was not checked.

## Related formats

- [RIPscrip](../r/ripscrip.md): the language that uses the icons
- [BGI image](../b/bgi-image.md): the same layout, according to RIPscrip's description

## Technical specification

From deark's source. The width less 1 and the height less 1 come first, 2 bytes each and little-endian. Every row has four colour planes one after another. The colours are the usual 16 of a PC. Two more bytes follow the picture.

How `.msk` and `.hot` differ was not found; deark reads them in the same way.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/RIPscrip_Icon>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RIPscrip_Icon), CC0
- [dexvert: `src/format/image/ripIcon.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/ripIcon.js)
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 383
