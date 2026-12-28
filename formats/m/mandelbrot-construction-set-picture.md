---
id: mandelbrot-construction-set-picture
name: "Mandelbrot Construction Set picture"
also_known_as: ["M.C.S. FLI picture"]
kinds: ["raster"]
extensions: ["pic"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "<=1993"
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

# Mandelbrot Construction Set picture

Pictures of the Mandelbrot set from a program for the Commodore 64. They use FLI, a trick that gives every pixel line its own colours, and have 160 × 200 pixels.

## How to recognise it

The first two bytes are the load address, `00 40` ($4000). The file name ends in `.PIC`. The third byte is the mark of the packing, which can differ between files.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [GoDot](https://github.com/godot64/GoDot) | loads and saves |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GoDot: Mandelbrot Construction Set loader](https://www.godot64.de/german/l_mcs.htm): the parts of the file and the packing (in German)
- [GoDot: l_MCS.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_MCS.a): the loader's source
- [GoDot: s_MCSfli.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/savers/s_MCSfli.a): the saver's source
- [64'er 11/1994](https://archive.org/details/64ermagazin199411), in German: describes GoDot's loader and calls the Mandelbrot Construction Set a program for FLI pictures
- [GO64! 12/1999](https://archive.org/details/GO64_1999-12_CSW_Verlag_DE_en): says that the program is from the magazine 64'er

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026, titles and texts. By GO64! the program came from the magazine 64'er, so one of the magazine's disks probably has it; which one is not known.

## Related formats

- [XRay FLI](../x/xray-fli.md): the same parts, not packed
- [C64 FLI raw screen](../c/c64-fli-raw-screen.md): FLI pictures of other programs
- [MCS](../m/mcs.md): a format for Atari computers with the same short name

## Technical specification

After the load address and the mark comes one packed stream. Unpacked, it holds:

| Size | Content |
|---|---|
| 8 × 1,024 | eight video RAMs: 1,000 bytes each and 24 unused ones |
| 8,192 | bitmap: 8,000 bytes and 192 unused ones |
| 1,000 | colour RAM |
| 1 | border colour |
| 1 | background colour |
| 22 | the rest of the colour RAM |

**Packing.** A byte that isn't the mark stands for itself. After the mark comes a count. If the count is 4 or more, a value follows and is repeated that many times. If it is below 4, no value follows, and the mark byte itself is repeated that many times. GoDot's saver uses `9B` as the mark, writes runs of fewer than four bytes plainly, and limits a run to 255.

**Pixels.** The bitmap has 25 rows of 40 cells, eight bytes for each cell from top to bottom. Two bits make a pixel, the highest pair on the left: 00 is the background, 01 the high half of the video RAM byte, 10 its low half, 11 the low half of the colour RAM byte. The first video RAM is for the first line of every cell, the second for the second line, and so on.

## Open questions and notes

- The maker isn't named in GoDot's source, and a web search found no other description of the program.
- The date limit is the first version of GoDot's loader, February 1993.

## Sources

- [GoDot: Mandelbrot Construction Set loader](https://www.godot64.de/german/l_mcs.htm)
- [GoDot: l_MCS.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_MCS.a)
- [GoDot: s_MCSfli.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/savers/s_MCSfli.a)
