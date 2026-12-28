---
id: mink-fd
name: "Mink FD and FE picture"
also_known_as: ["FD", "FE", "BMP/FD"]
kinds: ["raster"]
extensions: ["bmp"]
mime_types: []
platforms: ["Windows"]
developers: ["Mink"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Mink FD and FE picture

Two packings for pictures with 24 or 32 bits per pixel from the visual novel maker Mink. Both build a pixel from its neighbours; FE uses more neighbours and a list of operations that changes all the time.

## How to recognise it

The file starts with `FD`, `Fd` or `Fe`, then the byte 24 or 32. The byte after that is 0 or 1 in FD and 0 in FE.

## Versions and variants

| Signature | Packing | Read by |
|---|---|---|
| `FD`, `Fd` | a fixed table of 38 operations | GARbro |
| `Fe` | a moving list of 163 operations | arc_conv |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows FD |
| [arc_conv](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/arc_mink.asm) | turns FE into a TGA picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageFD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mink/ImageFD.cs): the packing of FD
- [arc_conv, `arc_mink.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/arc_mink.asm): the packing of FE, in assembly language

## Samples

None recorded yet.

## Original software

- [Mission of Murder, trial](https://web.archive.org/web/20030206194740/http://www.mink.co.jp:80/lineup/mm/mission_of_murder.exe) (Mink, Windows): from the maker's site, saved in February 2003
- [Izayoi, trial](https://web.archive.org/web/20040805073313/http://www.mink.co.jp:80/lineup/izayoi/izayoi_taiken_hontai.EXE) (Mink, Windows): from the maker's site, saved in August 2004
- [Danger Angel](https://archive.org/details/danger-angel) (Mink, 2003, Windows). Changed copy: patched and made to run without installing; no unchanged copy was found

These are games for adults. Whether they have pictures of this kind isn't known. None of them was opened for this page.

## Related formats

- [Mink FC picture](../m/mink-fc.md): the format with a similar header and the same way to write numbers
- [Mink packed bitmap](../m/mink-packed-bmp.md), [Mink DAT picture](../m/mink-dat-picture.md), [Mink GDF picture](../m/mink-gdf.md): other formats of this maker

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | `FD`, `Fd` or `Fe` |
| 0x02 | 1 | bits per pixel, 24 or 32 |
| 0x03 | 1 | flag: 0 or 1 in FD, 0 in FE. GARbro reads it but doesn't use it |
| 0x04 | 2 | width, low byte first |
| 0x06 | 2 | height, low byte first |
| 0x08 | 8 | not known |
| 0x10 | | packed pixels |

The bottom row comes first. Bits, numbers and signed numbers work as in [FC](../m/mink-fc.md). "Up" means towards the rows stored before.

**Copies.** A copy has two numbers for its source, Y and then X. If Y is even, the source lies Y ÷ 2 rows up and X + 1 pixels to the left. If Y is odd, it lies (Y + 1) ÷ 2 rows up and X pixels to the right.

**A corrected copy** also uses the neighbour at an offset. New pixel = source pixel + neighbour of the new pixel − neighbour of the source pixel, both neighbours at the same offset.

**Differences** are three signed numbers in the order red, green, blue.

### FD

Read a number N for each step:

| N | Operation | Offset |
|---|---|---|
| 0 | neighbour plus differences | 0 |
| 1 | plain copy | |
| 2 | 24 plain bits: red, green, blue | |
| 3 to 5 | neighbour plus differences | 1 to 3 |
| 6 | corrected copy | 0 |
| 7 | corrected copy | 2 |
| 8 | corrected copy | 1 |
| 9 | corrected copy | 3 |
| 10 to 15 | neighbour plus differences | 4 to 9 |
| 16 to 21 | corrected copy | 4 to 9 |
| 22 to 29 | neighbour plus differences | 10 to 17 |
| 30 to 37 | corrected copy | 10 to 17 |

After Y and X, both kinds of copy have a third number C. The copy is C + 1 pixels long.

The offsets, as pixels to the side (minus = left) and rows up:

- 0: −1, 0
- 1: 0, 1
- 2: 1, 1
- 3: −1, 1
- 4: 0, 2; 5: −2, 0
- 6: 0, 3; 7: −3, 0
- 8: 0, 4; 9: −4, 0
- 10: 0, 5; 11: −5, 0
- 12: 0, 6; 13: −6, 0
- 14: 0, 7; 15: −7, 0
- 16: 0, 8; 17: −8, 0

A pixel is reckoned as one number of 24 bits with blue in the lowest byte. So if blue goes above 255 or below 0, green changes by one too, and the same goes from green to red. This holds for differences and for corrected copies.

### FE

There are 163 operations in a list. Read a number N for each step: the place in the list, counted from 0. After use the operation moves two places towards the front. From place 1 it moves to the front, and at place 0 it stays.

| Operation | Meaning | Offset |
|---|---|---|
| 0 | 24 plain bits: red, green, blue | |
| 1 | plain copy with Y, X and a number C; C + 2 pixels long | |
| 2 | plain copy of one pixel, with Y and X | |
| 3 to 42 | corrected copy with Y and X; then a bit: 0 = one pixel, 1 = two | 0 to 39 |
| 43 to 82 | neighbour plus differences | 0 to 39 |
| 83 to 122 | neighbour + left pixel − neighbour of the left pixel, plus differences | 0 to 39 |
| 123 to 162 | neighbour + pixel above − neighbour of the pixel above, plus differences | 0 to 39 |

At the start the list holds, in this order: 0, 1, 2; then 43 to 82; then 83, 123, 84, 124 and so on up to 122, 162; then 3 to 42.

The 40 offsets, as pixels to the side and rows up:

- 0 to 3: (−1, 0), (0, 1), (1, 1), (−1, 1)
- 4 to 11: (−2, 0), (−2, 1), (−2, 2), (−1, 2), (0, 2), (1, 2), (2, 2), (2, 1)
- 12 to 23: (−3, 0), (−3, 1), (−3, 2), (−3, 3), (−2, 3), (−1, 3), (0, 3), (1, 3), (2, 3), (3, 3), (3, 2), (3, 1)
- 24 to 39: (−4, 0), (−4, 1), (−4, 2), (−4, 3), (−4, 4), (−3, 4), (−2, 4), (−1, 4), (0, 4), (1, 4), (2, 4), (3, 4), (4, 4), (4, 3), (4, 2), (4, 1)

Differences are added to a pixel as one number of 24 bits, as in FD. In corrected copies arc_conv reckons blue and green for themselves, modulo 256, but takes one away from red if blue went below 0.

### Opacity

With 32 bits, runs of opacity follow in the same stream of bits when all colours are done: 8 bits of value, then a number N. The value holds for N + 1 pixels.

## Open questions and notes

- No reader was found that knows both kinds, so neither description could be checked against another one.
- For numbers with more than two further bytes, GARbro's code for FD adds a byte before it moves the others up, and not after. That looks like a slip. Such numbers are too large for normal pictures.

## Sources

- Date: no source
- [GARbro, `ImageFD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mink/ImageFD.cs)
- [arc_conv, `arc_mink.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/arc_mink.asm)
