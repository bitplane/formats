---
id: hzk16
name: "HZK16 Chinese bitmap font"
also_known_as: ["HZK", "hzk16s", "GB2312 dot matrix font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["lib"]
mime_types: []
platforms: ["DOS", "any"]
developers: []
first_released: "<=1991"
date_basis: "sourced limit: the manual of the 2.13 Chinese system, 1991, names the file"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer", "specification"]
---

# HZK16 Chinese bitmap font

A font with the Chinese characters of the standard GB 2312, each 16 × 16 pixels with one bit for a pixel. It has no header and no list of places: where a character is follows from its code. The Chinese version of The Lost Files of Sherlock Holmes: The Case of the Serrated Scalpel has one as `Hzk16.lib`.

## How to recognise it

There is no signature. The file is called `HZK16` or similar. A file with all 94 × 94 places has 282,752 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | uses the font of the Sherlock Holmes game |
| [hzk-osd](https://github.com/lmshao/hzk-osd) | makes BMP pictures of a text |
| [hzk16](https://github.com/tounan/hzk16) | a short Python script that takes letters out |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- hzk-osd, [`font.c`](https://github.com/lmshao/hzk-osd/blob/2cf893b956a891bd2456e9de0d8e670ddbe7efd0/font.c)
- hzk16, [`hzk.py`](https://github.com/tounan/hzk16/blob/a4391d86966eec1dc5c9a0a5f0f4548dc492f522/hzk.py)
- ScummVM, [`fonts.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sherlock/fonts.cpp)

## Samples

- [shanshanjade/HZK16, folder `16x16`](https://github.com/shanshanjade/HZK16/tree/1ded360be72fe75d97bb68ec0334db1d8de07f14/%E5%AD%97%E5%BA%93/16x16): [HZK16C](https://github.com/shanshanjade/HZK16/blob/1ded360be72fe75d97bb68ec0334db1d8de07f14/%E5%AD%97%E5%BA%93/16x16/HZK16C), [HZK16X](https://github.com/shanshanjade/HZK16/blob/1ded360be72fe75d97bb68ec0334db1d8de07f14/%E5%AD%97%E5%BA%93/16x16/HZK16X), [hzk16f](https://github.com/shanshanjade/HZK16/blob/1ded360be72fe75d97bb68ec0334db1d8de07f14/%E5%AD%97%E5%BA%93/16x16/hzk16f), [hzk16h](https://github.com/shanshanjade/HZK16/blob/1ded360be72fe75d97bb68ec0334db1d8de07f14/%E5%AD%97%E5%BA%93/16x16/hzk16h), 261,696 bytes each
- [lmshao/hzk-osd, folder `font`](https://github.com/lmshao/hzk-osd/tree/2cf893b956a891bd2456e9de0d8e670ddbe7efd0/font): [hzk16f](https://github.com/lmshao/hzk-osd/blob/2cf893b956a891bd2456e9de0d8e670ddbe7efd0/font/hzk16f), [hzk16h](https://github.com/lmshao/hzk-osd/blob/2cf893b956a891bd2456e9de0d8e670ddbe7efd0/font/hzk16h), [hzk16k](https://github.com/lmshao/hzk-osd/blob/2cf893b956a891bd2456e9de0d8e670ddbe7efd0/font/hzk16k), [hzk16s](https://github.com/lmshao/hzk-osd/blob/2cf893b956a891bd2456e9de0d8e670ddbe7efd0/font/hzk16s), 261,696 bytes each

## Original software

Which program had the font first is not known. Chinese systems for DOS, which draw their letters from such fonts:

- [UCDOS 7.0](https://archive.org/details/ucdos7), DOS
- [UCDOS SDK for C/C++](https://archive.org/details/ucdos-sdk), the maker's kit for programmers

In neither was a file named `HZK16` seen: they hold images of disks.

None of them was opened for this page.

## Related formats

None known.

## Technical specification

A character takes 32 bytes: 16 rows from the top, 2 bytes each, left byte first. The highest bit is the left pixel, and 1 belongs to the letter.

GB 2312 gives a character two bytes, h and l, each from 0xA1 on. Its place in the file is

((h − 0xA1) × 94 + (l − 0xA1)) × 32

In the Sherlock Holmes game the two bytes can also be from 0x41 on, between the marks `@$` and `$@` in the text. Then 0x41 is taken off in place of 0xA1.

## Open questions and notes

- The three readers agree on the layout. The first one to make such a file wasn't found.

## Sources

- Date: [collection with the manual of the 2.13 Chinese system](https://archive.org/details/laoguangpan.set.21), 1991, in Chinese
- [`surface.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sherlock/surface.cpp)
- [`font.c`](https://github.com/lmshao/hzk-osd/blob/2cf893b956a891bd2456e9de0d8e670ddbe7efd0/font.c)
- [`hzk.py`](https://github.com/tounan/hzk16/blob/a4391d86966eec1dc5c9a0a5f0f4548dc492f522/hzk.py)
- [`fonts.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sherlock/fonts.cpp)
