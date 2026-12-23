---
id: pi-image-format
name: "Pi (image format)"
also_known_as: []
kinds: ["raster"]
extensions: ["pi"]
mime_types: []
platforms: ["Japanese PCs (PC-88, PC-98, MSX2, FM Towns)"]
developers: ["Yanagisawa"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Pi (image format)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pc88PI"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Pi (image format)

Pi is a raster graphics format that was used mainly in Japan. It was apparently developed by the same "Yanagisawa" person who developed [PIC](../p/pic-yanagisawa.md) and [PIC2](../p/pic2.md).

## How to recognise it

Files begin with ASCII "`Pi`".

Names other tools give it: `Pi bitmap`, `Yanagisawa Pi 16 color picture`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| RECOIL | decodes the picture: header Pi, 16 or 256 colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [The XV Japanese extension](http://www.ikemo.to/xv-jp-extension/e/) → xvpi.c
- <http://www.vector.co.jp/soft/dos/art/se002524.html>

## Documentation

### More links

- [pi_tech.htm](https://web.archive.org/web/20160506202845/<http://www.jisyo.com/viewer/faq/pi_tech.htm)> (from archive.org; Japanese)
- [PITECH.LZH](https://web.archive.org/web/20101125181854/<http://www.jisyo.com/viewer/faq/PITECH.LZH)> (from archive.org; Japanese)
- [pi-pic.htm](https://mooncore.eu//bunny/txt/pi-pic.htm) Pi graphics format (English)

## Samples

- <https://sourceforge.net/p/recoil/bugs/12/> → [NEC_PC98_PI_files.zip](https://sourceforge.net/p/recoil/bugs/12/attachment/NEC_PC98_PI_files.zip)
- [(forum post)](http://nfggames.com/forum2/index.php?topic=4976.msg32643) → [PIC.rar](https://dl.dropbox.com/u/51368068/PIC.rar) → PIC/pi/...
- [dexvert samples: pc88PI](https://sembiance.com/fileFormatSamples/image/pc88PI/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Pi_(image_format)), CC0
- [dexvert: `src/format/image/pc88PI.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pc88PI.js)
- [recoil: `recoil.fu` line 9964](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9964)
