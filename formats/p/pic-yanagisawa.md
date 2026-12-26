---
id: pic-yanagisawa
name: "PIC (Yanagisawa)"
also_known_as: ["NEC PC-88 VA PIC", "MSX2 YPIC"]
kinds: ["raster"]
extensions: ["pic", "jpc"]
mime_types: []
platforms: ["Sharp X68000", "NEC PC-88 VA", "FM Towns", "Classic Mac OS", "MSX2"]
developers: ["Akira Yanagisawa"]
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

PIC is a picture format from Japan. Akira Yanagisawa made it for the Sharp X68000 and its pictures of 32,768 colours; versions for other computers followed. It packs without loss and is meant for drawings in the style of cartoon films, with large areas of one colour. [PIC2](../p/pic2.md) is a later format.

The specification is signed only "Yanagisawa". The full name is in two program texts. (source: [OS/2 Shareware BBS Full Collection](https://archive.org/details/os2sharewarebbs) → Graphics.zip → image2.zip → read_himage.txt) (source: [Acorn User Cover CD 9](https://archive.org/details/cdrom-riscos-au-cd9) → Art_Directory/Viewers/Megumi/!Megumi/!Help)

## How to recognise it

Files begin with ASCII "`PIC`". Note that this does not distinguish them from [Psion PIC](../p/psion-pic.md).

Names other tools give it: `Yanagisawa PIC image file`, `PIC bitmap`, `Yanagisawa PIC bitmap`.

TrID has a separate definition for files with no comment, which begin `50 49 43 1A`.

## Versions and variants

The low half of one byte in the header names the computer, the high half a mode of that computer. The table follows the author's specification.

| Low half | Computer | Colours | Mode (high half) |
|---|---|---|---|
| 0 | Sharp X68000 | 16, 256, 32,768; 65,536 in the extension called APIC | 0 |
| 1 | NEC PC-88 VA | 256, 4,096, 65,536 | bit 0: "HR", the picture fills half the screen; bit 1: two pixels of 256 colours in each stored pixel of 16 bits |
| 2 | FM Towns | 32,768 | screen mode less 5: `C` normal, `5` low resolution (320 × 240) |
| 3 | Macintosh | 32,768 | not described |
| 15 | general | 16, 256, 4,096, 32,768, 65,536, 16.7 million | shape of the pixels: 0 square, 1 as on the X68000, 15 as given in the header |

RECOIL also tells two kinds by the comment, which the specification doesn't mention: `/MM/` right after `PIC` for the MSX2, with `/MS` and A, B or C later in the comment for the MSX2+.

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

- [PIC format specification](https://web.archive.org/web/20160514054841/http://www.jisyo.com/viewer/faq/pic_tech.htm) by the author, 26 September 1993 (in Japanese, archived copy): the whole format, with all kinds
- [RECOIL's `DecodeX68KPic`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9245): a reader for the X68000, FM Towns, PC-88 VA and MSX kinds
- [An article about reading PIC files in Unity](https://qiita.com/tomotaco/items/705f79ae59368417aef8), 2014 (in Japanese): history of the format, and a reader for 32,768 and 65,536 colours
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

This follows the author's specification. Numbers of two bytes have the high byte first.

| Size | Content |
|---|---|
| 3 | `PIC` |
| any | comment, without the byte `1A` |
| 1 | `1A`, end of the comment |
| any | filler bytes other than 0, usually none |
| 1 | 0, the real end of the comment |
| 1 | 0, reserved |
| 1 | kind: low half the computer, high half its mode |
| 2 | bits per pixel |
| 2 | width |
| 2 | height |
| varies | more fields in the general kind, and the palette, if there is one |
| rest | the packed pixels |

### Colours

The letters stand for bits, from the highest down. I is one more low bit for all three colours.

| Kind | Bits per pixel | Palette | Colour |
|---|---|---|---|
| X68000 | 4, 8 | one number of 16 bits for each colour | `GGGGGRRRRRBBBBBI` |
| X68000 | 15 | none | `GGGGGRRRRRBBBBB` |
| X68000 | 16 | none | `GGGGGRRRRRBBBBBI` |
| PC-88 VA | 8 | none | `GGGRRRBB` |
| PC-88 VA | 12 | none | `GGGGRRRRBBBB` |
| PC-88 VA | 16 | none | `GGGGGGRRRRRBBBBB` |
| FM Towns | 15 | none | `GGGGGRRRRRBBBBB` |
| Macintosh | 15 | none | `RRRRRGGGGGBBBBB` |
| general | 4, 8 | green, red, blue, see below | |
| general | 12, 15, 16 | none | as `GGGGRRRRBBBB` and the two X68000 kinds |
| general | 24 | none | 8 bits each of green, red, blue |

The general kind may also have 32 bits, but the specification says that their order isn't settled.

In mode bit 1 of the PC-88 VA the header gives 16 bits and half the height. Two rows of 8-bit pixels were put side by side, the even row left and the odd row right, and each two neighbours joined to one pixel of 16 bits, with the left one in the low byte. So a stored row holds first all pixels of an even row, then all of the odd row under it.

### Shape of the pixels

- X68000: square with 16 colours, otherwise about 16:9 for a picture of 512 × 512 pixels. A variant for square pixels says so in the comment.
- PC-88 VA: the picture always fills the screen, so 640 × 200 has pixels twice as high as wide. In "HR" mode 320 × 400 is half a screen with square pixels.
- FM Towns and Macintosh: square.

### More fields in the general kind

After the height come:

| Size | Content |
|---|---|
| 2 | column where the picture was saved from; −1 is none |
| 2 | row, in the same way |
| 2 | shape of a pixel: width in the high byte, height in the low byte |
| 1 | only with 4 or 8 bits per pixel: number of bits *n* of each part of a palette colour |
| varies | only with 4 or 8 bits per pixel: the palette, *n* bits each of green, red and blue for every colour, without gaps |

The packed pixels follow at the very next bit, also in the middle of a byte.

### Packing

The rows are read from top to bottom as one long line: the right end of a row goes on at the left end of the next. The file only stores the points where the colour changes. The highest bit of a byte comes first.

The pixels start out empty, the place is one before the first pixel and the colour is 0. Then these three steps repeat:

1. **Length.** Count the ones up to the first zero, *n*. The next *n* + 1 bits are a number, and the length is this number + 2^(*n* + 1) − 1. The smallest length is 1. The next change is this many pixels further on. The pixels before it (length − 1) get the current colour. If one of them already has a colour from step 3, it keeps it, and that becomes the current colour. The picture is complete when its last pixel is reached.
2. **Colour** of the pixel at the change. With 4 or 8 bits per pixel it is the number in the palette. Otherwise a bit 0 is followed by the colour itself, and a bit 1 by a 7-bit place in a table of 128 colours.
3. **Chain.** A bit 0 means none. After a bit 1 the same colour is followed downwards, one row at each code, and these pixels are filled in at once:

| Bits | Next pixel of the chain |
|---|---|
| `10` | straight below |
| `01` | one to the left |
| `11` | one to the right |
| `0010` | two to the left |
| `0011` | two to the right |
| `000` | end of the chain |

Chains don't cross the left or right edge.

A new colour takes the place in the table that was unused for the longest time. In RECOIL's code the first new colour goes to place 1, the next to 2, and so on to 127, then 0. Using a place, too, makes it the newest one.

In X68000 pictures of 16 colours with more than 512 rows, the writer ends all chains at row 512, so that a program with little memory can unpack them in two halves.

### Names

Some lists of formats have "Japan PIC" with the extension `.jpc`. It is probably this format: the program DISPLAY by Jih-Shin Ho calls it that.

## Open questions and notes

- RECOIL and the specification differ in the general kind. RECOIL skips the six bytes after the height, then reads 16-bit palette colours as on the X68000. By the specification a byte with the number of bits comes first and the palette is packed.
- RECOIL also skips six bytes for the FM Towns in mode 0. The specification has more fields only in the general kind.
- RECOIL doesn't read the kinds PC-88 VA in mode 0, FM Towns in mode 5 and Macintosh, nor 12, 24 and 32 bits.
- Some APIC files end exactly with their last bit. The author's program `pic.r` reads a few bytes ahead and reports an error for them; the files are fine.

## Sources

- Date: [Pi and PIC graphics formats](https://mooncore.eu//bunny/txt/pi-pic.htm), "developed around 1990"
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PIC_(Yanagisawa)), CC0
- [dexvert: `src/format/image/yanagisawaPIC.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/yanagisawaPIC.js)
- [recoil: `recoil.fu` line 9245](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9245)
- [PIC format specification](https://web.archive.org/web/20160514054841/http://www.jisyo.com/viewer/faq/pic_tech.htm)
- [An article about reading PIC files in Unity](https://qiita.com/tomotaco/items/705f79ae59368417aef8)
- [RECOIL issue 11](https://sourceforge.net/p/recoil/bugs/11/)
