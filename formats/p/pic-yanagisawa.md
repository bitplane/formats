---
id: pic-yanagisawa
name: "PIC (Yanagisawa)"
also_known_as: ["NEC PC-88 VA PIC", "MSX2 YPIC"]
kinds: ["raster"]
extensions: ["pic", "jpc"]
mime_types: []
platforms: []
developers: ["Yanagisawa"]
first_released: "~1990"
date_basis: "sourced"
registry_ids:
  just_solve: "PIC (Yanagisawa)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["yanagisawaPIC"]
opened_by: "open tool"
status: researched
needs: []
---

# PIC (Yanagisawa)

PIC is a raster graphics format that was used mainly in Japan. It was apparently developed by the same "Yanagisawa" person who developed [Pi](../p/pi-image-format.md) and [PIC2](../p/pic2.md).

Yanagisawa's full name is reported to be Akira Yanagisawa. (source: [OS/2 Shareware BBS Full Collection](https://archive.org/details/os2sharewarebbs) → Graphics.zip → image2.zip → read_himage.txt) (source: [Acorn User Cover CD 9](https://archive.org/details/cdrom-riscos-au-cd9) → Art_Directory/Viewers/Megumi/!Megumi/!Help)

## How to recognise it

Files begin with ASCII "`PIC`". Note that this does not distinguish them from [Psion PIC](../p/psion-pic.md).

Names other tools give it: `Yanagisawa PIC image file`, `PIC bitmap`, `Yanagisawa PIC bitmap`.

TrID has a separate definition for files with no comment, which begin `50 49 43 1A`.

## Versions and variants

| Kind | Mark in the header |
|---|---|
| Sharp X68000 | platform numbers 0 and 0x1F |
| FM Towns | platform numbers 2 and 0xC2 |
| PC-88 VA | platform numbers 0x11 and 0x21 (twice as high) |
| MSX2 | text `/MM/` after `PIC` |
| MSX2+ | text `/MS` with A, B or C |

From [RECOIL's `recoil.fu`, line 9245](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9245).

## What opens it

| Program | What it does |
|---|---|
| wuimg | reads |
| RECOIL | reads the X68000, FM Towns, PC-88 VA and MSX kinds; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [The XV Japanese extension](http://www.ikemo.to/xv-jp-extension/e/) → xv310a-jp-extension-rev5.3.3.tar.gz → xvpic.c
- [DISP189A.ZIP](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/GRAPHICS/DISP189A.ZIP), [DISP189B.ZIP](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/GRAPHICS/DISP189B.ZIP) - DISPLAY by Jih-Shin Ho (DOS software)

## Documentation

- [PIC format specifications](https://web.archive.org/web/20160514054841/http://www.jisyo.com/viewer/faq/pic_tech.htm) (from archive.org, in Japanese)

- Specification: <https://web.archive.org/web/20160514054841/http://www.jisyo.com/viewer/faq/pic_tech.htm>

### More links

- [RECOIL issue 11](https://sourceforge.net/p/recoil/bugs/11/) has some info

## Samples

- [(forum post)](http://nfggames.com/forum2/index.php?topic=4976.msg32643) → [PIC.rar](https://dl.dropbox.com/u/51368068/PIC.rar) (dead link, no archived copy found) → PIC/pic/...
- [dexvert samples: yanagisawaPIC](https://sembiance.com/fileFormatSamples/image/yanagisawaPIC/)

## Original software

None recorded yet.

## Related formats

- [Pi](../p/pi-image-format.md): by the same author, for 16 and 256 colours
- [PIC2](../p/pic2.md): the later format

## Technical specification

High byte first. After `PIC` comes a comment that ends with the byte `1A`, then a zero byte, the platform number, the colour depth, the width and the height, each 16 bits. The picture is packed as a stream of bits. The Japanese specification describes the method; it was not read here.

What the ArchiveTeam wiki says:

### Disambiguation

See [PIC](https://fileformats.archiveteam.org/wiki/PIC) for more formats with that name.

Some file format lists include a format named Japan PIC or Japan Picture, with extension .jpc. Those are probably references to this format. As evidence, the DISPLAY program listed in the Software section calls this format "Japan PIC (.jpc)".

## Open questions and notes

None recorded yet.

## Sources

- Date: [Pi and PIC graphics formats](https://mooncore.eu//bunny/txt/pi-pic.htm), "developed around 1990"
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PIC_(Yanagisawa)), CC0
- [dexvert: `src/format/image/yanagisawaPIC.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/yanagisawaPIC.js)
- [recoil: `recoil.fu` line 9245](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9245)
- <https://mooncore.eu//bunny/txt/pi-pic.htm>
