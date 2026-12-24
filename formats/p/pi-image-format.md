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
date_basis: "sourced"
registry_ids:
  just_solve: "Pi (image format)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pc88PI"]
opened_by: "open tool"
status: researched
needs: []
---

# Pi (image format)

Pi is a raster graphics format that was used mainly in Japan. It was apparently developed by the same "Yanagisawa" person who developed [PIC](../p/pic-yanagisawa.md) and [PIC2](../p/pic2.md).

## How to recognise it

Files begin with ASCII "`Pi`".

Names other tools give it: `Pi bitmap`, `Yanagisawa Pi 16 color picture`.

The header proper starts after a comment that ends with the byte `1A`. In some files the `Pi` is missing or zeroed.

## Versions and variants

| Kind | What differs |
|---|---|
| 16 colours | depth byte 4 |
| 256 colours | depth byte 8 |

No version numbers are used.

## What opens it

| Program | What it does |
|---|---|
| wuimg | reads |
| RECOIL | reads 16 and 256 colours; not files that rely on a default palette; no writing |
| sakutool (SuperSakura) | converts to PNG; by the author of the English description |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [The XV Japanese extension](http://www.ikemo.to/xv-jp-extension/e/) → xvpi.c
- <http://www.vector.co.jp/soft/dos/art/se002524.html>

## Documentation

### More links

- [pi_tech.htm](https://web.archive.org/web/20160506202845/http://www.jisyo.com/viewer/faq/pi_tech.htm) (from archive.org; Japanese): the author's own description, second edition of 24 March 1991, with the header and the packing
- [PITECH.LZH](https://web.archive.org/web/20101125181854/http://www.jisyo.com/viewer/faq/PITECH.LZH) (from archive.org; Japanese)
- [pi-pic.htm](https://mooncore.eu//bunny/txt/pi-pic.htm) Pi graphics format (English)
- [RECOIL, `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L2988): source code; `PiStream` is the unpacking, `DecodePi` the header
- [GARbro, `ImageG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/System98/ImageG.cs): source code; `GraBaseReader` is the unpacking for 16 colours

## Samples

- <https://sourceforge.net/p/recoil/bugs/12/> → [NEC_PC98_PI_files.zip](https://sourceforge.net/p/recoil/bugs/12/attachment/NEC_PC98_PI_files.zip)
- [(forum post)](http://nfggames.com/forum2/index.php?topic=4976.msg32643) → [PIC.rar](https://dl.dropbox.com/u/51368068/PIC.rar) (dead link, no archived copy found) → PIC/pi/...
- [dexvert samples: pc88PI](https://sembiance.com/fileFormatSamples/image/pc88PI/)

## Original software

None recorded yet.

## Related formats

- [PIC (Yanagisawa)](../p/pic-yanagisawa.md): by the same author, for pictures with more colours
- [PIC2](../p/pic2.md): the later format
- [Tiare GRA](../t/tiare-gra.md): the same file without the two letters `Pi`

## Technical specification

All numbers have the high byte first.

**Header:**

1. `Pi`.
2. A comment of any length, up to the byte 1A.
3. Any bytes up to a 0. They are there so that a comment added with the DOS copy command does no harm.
4. A mode byte: bit 7 set = the palette is left out and a default one is used. The other bits are 0.
5. Two bytes for the shape of a pixel, n and m. If either is 0, pixels are square.
6. The depth: 4 for 16 colours (and for 8), or 8 for 256.
7. Four letters for the computer that saved the file, such as `X68K` or `PC98`.
8. A 2-byte length, and that many bytes for this computer's own use.
9. Width and height, 2 bytes each.
10. The palette, if there is one: red, green, blue for each colour, one byte each. The values stand in the upper bits.
11. The packed pixels.

**Colours.** The bits are read from the highest one of each byte. A colour is coded by its place in a list, and there is one list for each possible colour of the pixel before. At the start the list for colour a is a, a − 1, a − 2 and so on, modulo the number of colours. After use, a colour moves to the front of its list.

| Bits | Place |
|---|---|
| 1 and 1 bit | 0 or 1 |
| 00 and 1 bit | 2 or 3 |
| 010 and 2 bits | 4 to 7 |
| 011 and 3 bits | 8 to 15 |

With 256 colours the pattern goes on: a 0, then n ones with a 0 behind them, then n + 1 bits, and the place is 2^(n+1) + these bits. After six ones, for the places 128 to 255, the 0 is left out.

**Pixels.** They are stored in pairs, as one long row through the whole picture.

1. Read two colours. The first uses the list of colour 0. This pair fills two rows above the picture, which only serve as a source for copies.
2. Read a code for the place to copy from:

| Bits | Copy from |
|---|---|
| 00 | 2 pixels back if the last two pixels are the same, otherwise 4 pixels back |
| 01 | the row above |
| 10 | two rows above |
| 110 | the row above, 1 pixel to the right |
| 111 | the row above, 1 pixel to the left |

3. If the code isn't the same as the one before, a length follows: n ones, a 0, and n bits. The length is 2^n + these bits, counted in pairs. The copy may overlap itself. Go on with step 2.
4. If the code is the same as the one before, there is no copy. Read a pair of colours, then a bit: 1 = another pair follows, 0 = the end. Then forget the last code and go on with step 2.

**Files without the signature.** Some games use the same data with another header: see the pages under Related formats.

## Open questions and notes

- The unpacking was compared in RECOIL and GARbro. Both do the same.
- The author's document describes a default palette for 256 colours, but the archived copy is damaged at this place. RECOIL doesn't read files that rely on a default palette.
- The author's document carries a copyright of 1990 and 1991. It says that the version for the X68000 is by Yanagisawa, and those for the PC-98 and the PC-88 VA by others.

## Sources

- Date: [Pi and PIC graphics formats](https://mooncore.eu//bunny/txt/pi-pic.htm), "developed around 1990"
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Pi_(image_format)), CC0
- [dexvert: `src/format/image/pc88PI.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pc88PI.js)
- [recoil: `recoil.fu` line 9964](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9964)
- <https://mooncore.eu//bunny/txt/pi-pic.htm>
