---
id: leaf-lgf
name: "Leaf LGF picture"
also_known_as: ["LGF"]
kinds: ["raster"]
extensions: ["lgf"]
mime_types: []
platforms: ["Windows"]
developers: ["Leaf (Aquaplus)"]
first_released: "<=2009"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Leaf LGF picture

An unpacked picture with 8, 24 or 32 bits for each pixel from Windows visual novels of Leaf, a label of the Japanese company Aquaplus. The maker published the source of four of its games under the GNU General Public License, and one of them reads this format.

## How to recognise it

Starts with the text `lgf` in small letters. The next byte is 8, 9, 24 or 32.

## Versions and variants

| Byte 3 | Picture |
|---|---|
| 8 | 256 colours |
| 9 | 256 colours with transparency in the palette |
| 24 | blue, green, red |
| 32 | blue, green, red, alpha |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture, but see the note on palettes |
| [leaflegacy](https://github.com/blitzmikyu/leaflegacy) | plays the games again and reads all four kinds |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns the picture into a BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The maker's own source, `graphic.cpp`](https://github.com/jeeb/aquaplus-sources/blob/a791523b087ae5388bba029509df69ed528bbb51/%E9%8E%96/source/graphic.cpp) (in Japanese): `loadLGF` reads the file, and [`graphic.h`](https://github.com/jeeb/aquaplus-sources/blob/a791523b087ae5388bba029509df69ed528bbb51/%E9%8E%96/source/graphic.h) has the header
- [leaflegacy, `lgf.rs`](https://github.com/blitzmikyu/leaflegacy/blob/750c2baf133b76d6262796ae0a3272c6c7623f4f/crates/leaflegacy-formats/src/lgf.rs)
- [GARbro, `Leaf/ImageLGF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Leaf/ImageLGF.cs)
- [Crass, `Leaf.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/Leaf/Leaf.cpp): the header and the pixels, from 2009
- [asmodean, exlac](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exlac.html) (archived): a tool with source that unpacks the archives and writes these pictures as BMP files; the version of December 2009 names them

## Samples

None recorded yet.

## Original software

Not found for certain. These are games for Windows by the same maker, but whether they have this format isn't known:

- [To Heart PSE](https://archive.org/details/v30616_ToHeart_PSE) (Aquaplus, 2003, Windows): the PC version of the PlayStation game
- [Tenerezza](https://archive.org/details/TenerezzaPC) (Aquaplus, 2003, Windows)
- [Utawarerumono: Prelude to the Fallen](https://archive.org/details/utawarerumono-prelude-to-the-fallen) (Aquaplus, 2021, Windows)

The maker's site aquaplus.jp was looked at, and the web archive's list of leaf.aquaplus.co.jp; neither showed an old game or a trial version. None of them was opened for this page.

## Related formats

- [Leaf YANI animation](../l/leaf-yani.md): the animation from the same games
- [Leaf CZ10 picture](../l/leaf-cz10.md): a packed picture with alpha from the same maker

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `lgf` |
| 3 | 1 | bits for each pixel, or 9 |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 2 | shift to the right on the screen |
| 10 | 2 | shift down |
| 12 | 1,024 | only for 8 and 9: palette with 256 colours: blue, green, red, alpha |

Then come the pixels, not packed. The top row is first, and each row is filled up to a multiple of 4 bytes.

With 9 the alpha values of the palette are used. leaflegacy takes the picture as solid when all of them are 0. With 8 they are not used.

## Open questions and notes

- GARbro reads the palette as red, green, blue and doesn't expect rows to be filled up. The maker's source and leaflegacy agree on blue first and on rows of 4 bytes.
- The pictures lie in archives whose files are packed. A picture taken out of one has the form above.

## Sources

- [The maker's own source, `graphic.cpp`](https://github.com/jeeb/aquaplus-sources/blob/a791523b087ae5388bba029509df69ed528bbb51/%E9%8E%96/source/graphic.cpp)
- [`graphic.h`](https://github.com/jeeb/aquaplus-sources/blob/a791523b087ae5388bba029509df69ed528bbb51/%E9%8E%96/source/graphic.h)
- [leaflegacy, `lgf.rs`](https://github.com/blitzmikyu/leaflegacy/blob/750c2baf133b76d6262796ae0a3272c6c7623f4f/crates/leaflegacy-formats/src/lgf.rs)
- [GARbro, `Leaf/ImageLGF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Leaf/ImageLGF.cs)
- [Crass, `Leaf.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/Leaf/Leaf.cpp)
- [asmodean, exlac](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exlac.html)
