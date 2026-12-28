---
id: shima-seiki-dat
name: "Shima Seiki knitting program (DAT)"
also_known_as: ["DAT"]
kinds: ["raster"]
extensions: ["dat"]
mime_types: []
platforms: []
developers: ["Shima Seiki"]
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

# Shima Seiki knitting program (DAT)

A program for Shima Seiki's knitting machines, kept as a picture. Each row of the picture is one pass of the machine, each pixel in the middle is a needle, and its colour says what the needle does. Columns at both sides hold the settings of the pass, such as the yarn and the speed.

## How to recognise it

There is no signature. As the open tool writes it, the two bytes at 8 and the two at 16 hold 1000, and the picture starts at byte 1536 (0x600).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [knitout_to_dat_python](https://github.com/mhofmann-Khoury/knitout_to_dat_python) (Python, MIT; Northeastern University) | writes it from Knitout, and turns it back into Knitout |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description from the maker was found. Carnegie Mellon University had written one, but withdrew it when people from the company asked, as the notice in its place says. The layout here comes from the source of the open tool, which follows an earlier converter by the same university, so the two aren't independent:

- [Writer: `knitout_to_dat_converter.py`](https://github.com/mhofmann-Khoury/knitout_to_dat_python/blob/897651153fd0380dc20d6578f8bc81a48f96a8c2/src/knitout_to_dat_python/dat_file_structure/knitout_to_dat_converter.py)
- [Reader: `Dat_to_Knitout_Converter.py`](https://github.com/mhofmann-Khoury/knitout_to_dat_python/blob/897651153fd0380dc20d6578f8bc81a48f96a8c2/src/knitout_to_dat_python/dat_file_structure/Dat_to_Knitout_Converter.py)
- [One row of the picture: `Raster_Carriage_Pass.py`](https://github.com/mhofmann-Khoury/knitout_to_dat_python/blob/897651153fd0380dc20d6578f8bc81a48f96a8c2/src/knitout_to_dat_python/dat_file_structure/raster_carriage_passes/Raster_Carriage_Pass.py)
- [The colours and settings](https://github.com/mhofmann-Khoury/knitout_to_dat_python/tree/897651153fd0380dc20d6578f8bc81a48f96a8c2/src/knitout_to_dat_python/dat_file_structure/dat_codes)

## Samples

None recorded yet.

## Original software

- [SDS KnitPaint-Online](https://www.shimaseiki.com/product/knit/sds_knitpaint-online/), Windows 11, by Shima Seiki: the KnitPaint program of the maker's design system SDS-ONE APEX as a program of its own. It needs a code from the maker, and its page doesn't name the format

No copy was found at archive.org.

## Related formats

- [Knitout](../k/knitout.md): the open language the tool works with
- [Shima Knit Program (SKNP)](../s/shima-knit-program-sknp.md): another file with the maker's name

## Technical specification

Numbers have their low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | smallest x |
| 2 | 2 | smallest y |
| 4 | 2 | largest x; the width is this less the smallest, and 1 |
| 6 | 2 | largest y |
| 8 | 2 | 1000 |
| 16 | 2 | 1000 |
| 512 | 768 | 256 colours, 3 bytes each |
| 1536 | to the end | the picture |

The bytes in between are zero as the tool writes them.

**The picture** is in pairs of bytes: a colour number, and how many pixels it fills, up to 255. The tool never lets a pair run on into the next row.

**A row**, from left to right:

1. an outer margin of 10
2. 20 settings of 2 pixels each, with number 1 nearest to the needles
3. a margin of 4
4. the needles, one pixel each, and one pixel more at each end
5. a margin of 4, 20 more settings, again with number 1 nearest, and an outer margin of 10

A pixel of colour 13 stands just before the first needle that the pass uses, and another just after the last.

The tool also puts a fixed run of passes before and after the pattern, and a row of colour 1 that shows how wide it is.

| Colour of a needle | Meaning |
|---|---|
| 0 | nothing |
| 16 | passed by, no bed given |
| 216, 217 | passed by, front, back |
| 11, 12 | tuck, front, back |
| 51, 52 | knit, front, back |
| 3 | knit on both |
| 41 | knit front, tuck back |
| 42 | tuck front, knit back |
| 88 | tuck on both |
| 20, 30 | move the loop to the back, to the front |
| 101, 102 | split to the back, to the front |

| Setting on the left | Meaning |
|---|---|
| 1 | direction: 6 right, 7 left, 1 not given |
| 2 | how far the bed is moved sideways. To the right it is one less than the real number |
| 3 | how the beds line up; 1 when needles of both beds work at once |
| 4 | which way the bed is moved: 10 left, 11 right |
| 5, 6 | speed for knitting, for moving loops; 0, or the number of the speed plus 10 |
| 7 | 20 for a pause |
| 12 | 10 for a split with the yarn hook |
| 13 | loops to the sliders (1) or from them (3) |

| Setting on the right | Meaning |
|---|---|
| 1 | direction, as on the left |
| 3 | yarn carrier; 255 for none. For two, their digits are joined |
| 5 | 1 for no knitting, 2 for a move of the carriage only |
| 6 | number of the stitch size |
| 7 | 11 for the drop sinker |
| 9 | links process |
| 10 | carrier gripper: the yarn carrier when it is brought in, and that number plus 100 when it is taken out |
| 11 | 101 for the presser |
| 13 | stitch size for moving loops |
| 15 | yarn hook: 10 in, 20 out, 90 let go |

What the other settings do isn't in the source.

## Open questions and notes

- `.dat` is the ending of many formats. Three for embroidery are [Barudan](../b/barudan-dat-embroidery.md), [Hiraoka](../h/hiraoka-dat-embroidery.md) and [Sunstar](../s/sunstar-dat-embroidery.md).

## Sources

- Date: no source
- [knitout_to_dat_python: README](https://github.com/mhofmann-Khoury/knitout_to_dat_python/blob/897651153fd0380dc20d6578f8bc81a48f96a8c2/README.md)
- [`knitout_to_dat_converter.py`](https://github.com/mhofmann-Khoury/knitout_to_dat_python/blob/897651153fd0380dc20d6578f8bc81a48f96a8c2/src/knitout_to_dat_python/dat_file_structure/knitout_to_dat_converter.py)
- [`Dat_to_Knitout_Converter.py`](https://github.com/mhofmann-Khoury/knitout_to_dat_python/blob/897651153fd0380dc20d6578f8bc81a48f96a8c2/src/knitout_to_dat_python/dat_file_structure/Dat_to_Knitout_Converter.py)
- [`Raster_Carriage_Pass.py`](https://github.com/mhofmann-Khoury/knitout_to_dat_python/blob/897651153fd0380dc20d6578f8bc81a48f96a8c2/src/knitout_to_dat_python/dat_file_structure/raster_carriage_passes/Raster_Carriage_Pass.py)
- [`operation_colors.py`](https://github.com/mhofmann-Khoury/knitout_to_dat_python/blob/897651153fd0380dc20d6578f8bc81a48f96a8c2/src/knitout_to_dat_python/dat_file_structure/dat_codes/operation_colors.py), [`option_lines.py`](https://github.com/mhofmann-Khoury/knitout_to_dat_python/blob/897651153fd0380dc20d6578f8bc81a48f96a8c2/src/knitout_to_dat_python/dat_file_structure/dat_codes/option_lines.py) and [`option_value_colors.py`](https://github.com/mhofmann-Khoury/knitout_to_dat_python/blob/897651153fd0380dc20d6578f8bc81a48f96a8c2/src/knitout_to_dat_python/dat_file_structure/dat_codes/option_value_colors.py)
