---
id: alice-soft-gl3
name: "Alice Soft GL3 and GM3"
also_known_as: ["GL3", "GM3"]
kinds: ["raster"]
extensions: []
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
needs: ["date", "samples", "documentation"]
---

# Alice Soft GL3 and GM3

Pictures from games with Alice Soft's oldest engine, System 1. GL3 has 16 colours in four planes; GM3 has 8 colours in three planes and shows each row twice. They are packed row by row.

## How to recognise it

No signature. The palette of 48 bytes comes first, with values from 0 to 15 in GL3, and the place on the screen follows, a number of 32,768 or more.

## Versions and variants

| Kind | What differs |
|---|---|
| GL3 | 4 planes, with a palette |
| GM3 | 3 planes; the palette isn't read; each row is shown twice |

## What opens it

| Program | What it does |
|---|---|
| [system3-sdl2](https://github.com/kichikuou/system3-sdl2) | shows GL3 while a game runs. It has a reader for GM3, too, but the call to it is switched off |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [system3-sdl2, `ags_gl3.cpp`](https://github.com/kichikuou/system3-sdl2/blob/2a2c6f836709345894d16ae1cca1caa0460de9e0/src/sys/ags_gl3.cpp) and [`ags_gm3.cpp`](https://github.com/kichikuou/system3-sdl2/blob/2a2c6f836709345894d16ae1cca1caa0460de9e0/src/sys/ags_gm3.cpp): from an open port of a rebuilt engine. arc_unpacker and GARbro have no reader for them.
- [System 3 for Windows](http://takeda-toshiya.my.coocan.jp/alice/), in Japanese: the page of the rebuilt engine that the port comes from, with its source. It names the PC-98 versions.

## Samples

None recorded yet.

## Original software

- [Little Vampire](https://archive.org/details/little-vampire-fixed), Alice Soft, a disk for the PC-98. The system3-sdl2 project lists it among the games with System 1. Changed copy: by its description a row of numbers was taken off the screen, and the title picture and music were repaired; no unchanged copy was found
- [D.P.S SG](https://archive.org/details/d_p_s_sg_1990_alice_soft_disk_x68k), 1990, disks for the Sharp X68000; the kind of its pictures was not checked

None of them was opened for this page.

## Related formats

- [Alice Soft VSP](alice-soft-vsp.md): the format that followed; packed in columns, not in rows

## Technical specification

Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 48 | palette: 16 entries of blue, red, green, with values from 0 to 15 |
| 48 | 2 | place on the screen: 32,768 + 80 times the row + the column in units of 8 pixels |
| 50 | 2 | width, in units of 8 pixels |
| 52 | 2 | height |
| 54 | | packed pixels |

Rows go from top to bottom. A row has its planes one after the other, the lowest bit of the colour first. A plane has one byte for 8 pixels, with the left pixel in the highest bit.

**Packing**

| Byte | Meaning |
|---|---|
| `00` n a, n below 128 | a, n times |
| `00` n, n from 128 | n - 128 times one byte from two rows up |
| `01` a | the byte a |
| `02` to `07`, then a | a, that many times |
| `08` to `0D` | 2 to 7 times one byte from two rows up |
| `0E` n | copy n bytes from plane 2 of this row |
| `0F` n | copy n bytes from plane 0 of this row; with n from 128, n - 128 bytes from plane 1 |
| `10` to `FF` | the byte itself |

The byte from two rows up is taken from the same plane, one place to the right of the place being written, and then repeated.

## Open questions and notes

- The files have no ending of their own in the source; how they lie in the game's data files isn't covered here.

## Sources

- Date: no source
- [system3-sdl2, `ags_gl3.cpp`](https://github.com/kichikuou/system3-sdl2/blob/2a2c6f836709345894d16ae1cca1caa0460de9e0/src/sys/ags_gl3.cpp)
- [`ags_gm3.cpp`](https://github.com/kichikuou/system3-sdl2/blob/2a2c6f836709345894d16ae1cca1caa0460de9e0/src/sys/ags_gm3.cpp)
- [System 3 for Windows](http://takeda-toshiya.my.coocan.jp/alice/)
