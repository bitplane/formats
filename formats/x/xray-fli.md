---
id: xray-fli
name: "XRay FLI"
also_known_as: ["XRay picture"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Windows", "Commodore 64"]
developers: []
first_released: "<=2016"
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

# XRay FLI

FLI pictures for the Commodore 64 made by XRay, a converter that runs on a PC. FLI gives every pixel line its own colours. The pictures have 160 × 200 pixels.

## How to recognise it

The file starts with the load address `FE 3F` ($3FFE). It isn't packed; with the parts below it is about 17,400 bytes long.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [GoDot](https://github.com/godot64/GoDot) | loads the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GoDot: XRay FLI loader](https://www.godot64.de/german/l_xrayfli.htm): the parts of the file (in German)
- [GoDot: l_XRayFLI.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_XRayFLI.a): the loader's source

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "XRay" together with "C64", and the full text for the name together with "FLI" and "Commodore 64". No site of the maker is known.

## Related formats

- [Mandelbrot Construction Set picture](../m/mandelbrot-construction-set-picture.md): the same parts, packed
- [C64 FLI raw screen](../c/c64-fli-raw-screen.md): FLI pictures of other programs

## Technical specification

| Offset | Size | Content |
|---|---|---|
| 0 | 2 | load address, $3FFE |
| 2 | 1 | border colour |
| 3 | 1 | background colour |
| 4 | 8 × 1,024 | eight video RAMs: 1,000 bytes each and 24 unused ones |
| 8,196 | 8,192 | bitmap: 8,000 bytes and 192 unused ones |
| 16,388 | 1,000 | colour RAM |

The bitmap has 25 rows of 40 cells, eight bytes for each cell from top to bottom. Two bits make a pixel, the highest pair on the left: 00 is the background, 01 the high half of the video RAM byte, 10 its low half, 11 the low half of the colour RAM byte. The first video RAM is for the first line of every cell, the second for the second line, and so on.

## Open questions and notes

- The maker of XRay isn't named in GoDot's source.

## Sources

- [GoDot: XRay FLI loader](https://www.godot64.de/german/l_xrayfli.htm)
- [GoDot: l_XRayFLI.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_XRayFLI.a)
