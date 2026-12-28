---
id: alice-soft-vsp
name: "Alice Soft VSP"
also_known_as: ["VSP", "VSP200l"]
kinds: ["raster"]
extensions: ["vsp"]
mime_types: []
platforms: ["NEC PC-98", "Windows"]
developers: ["Alice Soft"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Alice Soft VSP

A picture with 16 colours from games by Alice Soft, made for screens with four bit planes. It was used by the engines System 1 to System 3. A second kind has 8 fixed colours and 200 rows.

## How to recognise it

No signature. The first eight bytes are the left, top, right and lower edge, 2 bytes each, with left and right counted in units of 8 pixels.

## Versions and variants

| Kind | What differs |
|---|---|
| VSP | 4 planes, palette of 16 colours, pixels from offset 58 |
| VSP2L | 3 planes, fixed colours, each row shown twice, pixels from offset 26 |

## What opens it

| Program | What it does |
|---|---|
| [system3-sdl2](https://github.com/kichikuou/system3-sdl2) | shows both kinds while a game runs, in Linux, Windows and Android |
| [xsystem35-sdl2](https://github.com/kichikuou/xsystem35-sdl2) | shows VSP while a game runs |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns VSP into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [system3-sdl2, `ags_vsp.cpp`](https://github.com/kichikuou/system3-sdl2/blob/2a2c6f836709345894d16ae1cca1caa0460de9e0/src/sys/ags_vsp.cpp) and [`ags_vsp2l.cpp`](https://github.com/kichikuou/system3-sdl2/blob/2a2c6f836709345894d16ae1cca1caa0460de9e0/src/sys/ags_vsp2l.cpp): from an open port of a rebuilt engine
- [xsystem35-sdl2, `vsp.c`](https://github.com/kichikuou/xsystem35-sdl2/blob/0656592803a474417142222df895ee4c093d9685/src/vsp.c)
- [System 3 for Windows](http://takeda-toshiya.my.coocan.jp/alice/), in Japanese: the page of the rebuilt engine that system3-sdl2 comes from, with its source. It names the PC-98 and Windows versions of the games.
- [arc_unpacker, `vsp_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/alice_soft/vsp_image_decoder.cc)
- [haniwa.technology: VSP](https://haniwa.technology/tech/vsp.html): header, and commented code from xsystem35 for the packing

## Samples

None recorded yet.

## Original software

- [Dalk](https://archive.org/details/dalk-pc98), December 1992
- [Rance IV](https://archive.org/details/rance4-pc98), December 1993, a game for adults
- [AmbivalenZ](https://archive.org/details/ambivalenz), April 1994

All three are games by Alice Soft on disks for the PC-98. Which engine each one uses was not checked, and none was opened for this page.

## Related formats

- [Alice Soft PMS](alice-soft-pms.md): the format for 256 colours. arc_unpacker takes its older kind for a VSP if the byte at offset 8 isn't 0
- [Alice Soft GL3](alice-soft-gl3.md): from System 1

## Technical specification

Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | left edge, in units of 8 pixels |
| 2 | 2 | top edge |
| 4 | 2 | right edge, in units of 8 pixels; not part of the picture |
| 6 | 2 | lower edge; not part of the picture |
| 8 | 1 | 0. If it is something else, the file is the older kind of [PMS](alice-soft-pms.md) |
| 9 | 1 | palette bank: which group of 16 colours on the screen to use |
| 10 | 48 | palette: 16 entries of blue, red, green, with values from 0 to 15 |
| 58 | | packed pixels |

The picture is stored in columns 8 pixels wide, from left to right. In a column come the four planes one after the other, the lowest bit of the colour first. A plane is one byte for each row, from top to bottom, with the left pixel in the highest bit.

**Packing**

| Byte | Meaning |
|---|---|
| `00` n | copy n + 1 bytes from the same plane and rows of the column before |
| `01` n a | a, n + 1 times |
| `02` n a b | the pair a, b, n + 1 times |
| `03` n | copy n + 1 bytes from plane 0 of this column |
| `04` n | the same from plane 1 |
| `05` n | the same from plane 2 |
| `06` | the next copy from a plane (`03` to `05`) is inverted: each 0 bit becomes 1 and each 1 becomes 0 |
| `07` a | the byte a |
| `08` to `FF` | the byte itself |

**VSP2L:** the same packing with three planes, for blue, red and green. The colours are the eight that full or no blue, red and green can make.

## Open questions and notes

- In one System 3 game the left edge is counted in pixels (system3-sdl2).

## Sources

- Date: no source
- [system3-sdl2, `ags_vsp.cpp`](https://github.com/kichikuou/system3-sdl2/blob/2a2c6f836709345894d16ae1cca1caa0460de9e0/src/sys/ags_vsp.cpp)
- [`ags_vsp2l.cpp`](https://github.com/kichikuou/system3-sdl2/blob/2a2c6f836709345894d16ae1cca1caa0460de9e0/src/sys/ags_vsp2l.cpp)
- [xsystem35-sdl2, `vsp.c`](https://github.com/kichikuou/xsystem35-sdl2/blob/0656592803a474417142222df895ee4c093d9685/src/vsp.c)
- [System 3 for Windows](http://takeda-toshiya.my.coocan.jp/alice/)
- [arc_unpacker, `vsp_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/alice_soft/vsp_image_decoder.cc)
- [haniwa.technology: VSP](https://haniwa.technology/tech/vsp.html)
