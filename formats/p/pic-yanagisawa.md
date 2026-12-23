---
id: pic-yanagisawa
name: "PIC (Yanagisawa)"
also_known_as: ["NEC PC-88 VA PIC", "MSX2 YPIC"]
kinds: ["raster"]
extensions: ["pic", "jpc"]
mime_types: []
platforms: []
developers: ["Yanagisawa"]
first_released: "~1989"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "PIC (Yanagisawa)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["yanagisawaPIC"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# PIC (Yanagisawa)

PIC is a raster graphics format that was used mainly in Japan. It was apparently developed by the same "Yanagisawa" person who developed [Pi](https://fileformats.archiveteam.org/wiki/Pi_(image_format)) and [PIC2](https://fileformats.archiveteam.org/wiki/PIC2).

Yanagisawa's full name is reported to be Akira Yanagisawa. (source: [OS/2 Shareware BBS Full Collection](https://archive.org/details/os2sharewarebbs) → Graphics.zip → image2.zip → read_himage.txt) (source: [Acorn User Cover CD 9](https://archive.org/details/cdrom-riscos-au-cd9) → Art_Directory/Viewers/Megumi/!Megumi/!Help)

## How to recognise it

Files begin with ASCII "`PIC`". Note that this does not distinguish them from [Psion PIC](https://fileformats.archiveteam.org/wiki/Psion_PIC).

Names other tools give it: `Yanagisawa PIC image file`, `PIC bitmap`, `Yanagisawa PIC bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| RECOIL | decodes the picture: X68000, MSX, FM Towns and PC-88 VA kinds of the same header |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL) (as Sharp X68000 PIC)
- [The XV Japanese extension](http://www.ikemo.to/xv-jp-extension/e/) → xv310a-jp-extension-rev5.3.3.tar.gz → xvpic.c
- [DISP189A.ZIP](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/GRAPHICS/DISP189A.ZIP), [DISP189B.ZIP](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/GRAPHICS/DISP189B.ZIP) - DISPLAY by Jih-Shin Ho (DOS software)
- [wuimg](https://codeberg.org/kaleido/wuimg)

## Documentation

- [PIC format specifications](https://web.archive.org/web/20160514054841/<http://www.jisyo.com/viewer/faq/pic_tech.htm)> (from archive.org, in Japanese)

- Specification: <https://web.archive.org/web/20160514054841/http://www.jisyo.com/viewer/faq/pic_tech.htm>

### More links

- [RECOIL issue 11](https://sourceforge.net/p/recoil/bugs/11/) has some info

## Samples

- [(forum post)](http://nfggames.com/forum2/index.php?topic=4976.msg32643) → [PIC.rar](https://dl.dropbox.com/u/51368068/PIC.rar) → PIC/pic/...
- [dexvert samples: yanagisawaPIC](https://sembiance.com/fileFormatSamples/image/yanagisawaPIC/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Disambiguation

See [PIC](https://fileformats.archiveteam.org/wiki/PIC) for more formats with that name.

Some file format lists include a format named Japan PIC or Japan Picture, with extension .jpc. Those are probably references to this format. As evidence, the DISPLAY program listed in the Software section calls this format "Japan PIC (.jpc)".

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PIC_(Yanagisawa)), CC0
- [dexvert: `src/format/image/yanagisawaPIC.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/yanagisawaPIC.js)
- [recoil: `recoil.fu` line 9245](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9245)
