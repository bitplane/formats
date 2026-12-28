---
id: anycubic-pwsz
name: "Anycubic Photon Workshop archive (PWSZ)"
also_known_as: ["PWSZ", "PM7", "PM7M", "PM4U"]
kinds: ["raster", "vector"]
extensions: ["pwsz", "pm7", "pm7m", "pm4u"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Anycubic"]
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

# Anycubic Photon Workshop archive (PWSZ)

The newer file for resin 3D printers by Anycubic, for the Photon Mono M7, M7 Pro, M7 Max and Mono 4 Ultra. It replaces the older [Anycubic Photon Workshop slice file](../a/anycubic-photon-workshop.md) files. It is a ZIP archive with settings as JSON, preview pictures, and one file per layer. A layer can be a picture, or a set of outlines.

## How to recognise it

- A ZIP archive with `print_info.json`, `layers_controller.conf` and `anycubic_photon_resins.pwsp`.
- `scene.slice` in it starts with the text `ANYCUBIC-PWSZ`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Photon Workshop | Anycubic (closed program) |
| [UVtools](https://github.com/sn4k3/UVtools) | shows, repairs and converts files of resin printers; C# |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AnycubicZipFile.cs](https://github.com/sn4k3/UVtools/blob/fbeb05e60e48680b9178d4b7be9667b53d3ec1c6/UVtools.Core/FileFormats/AnycubicZipFile.cs) in UVtools: the reader and writer used for this page.
- No description by the maker was found.
- A converter for circuit boards of 2026, [gerber_to_layer_v2.py](https://github.com/MohammadAliNekouie/Gerber_to_STL_PNG_PWSZIMG/blob/14f12a877ac9306b5e046c32249b824c0f50429b/gerber_to_layer_v2.py), writes `.pwszImg` files: the 48 bytes before the lines, the number of lines at 40, the 17 bytes per line and the 8 bytes at the end agree with UVtools. It copies the head and the end from a sample file.

## Samples

None recorded yet.

## Original software

- [Download page of the maker](https://store.anycubic.com/pages/firmware-software), Photon Workshop 4.3.0 of December 2026 and older ones, free, for Windows and macOS
- [Photon Workshop 3.3.6](https://archive.org/details/anycubic-photon-workshop-v-3.3.6), for macOS, with manuals

None of them was opened for this page.

## Related formats

- [Anycubic Photon Workshop slice file](../a/anycubic-photon-workshop.md): the older files with one block of data.
- [Chitubox sliced model (CTB, CBDDLP)](../c/chitubox-ctb-cbddlp.md), [Elegoo GOO sliced model](../e/elegoo-goo.md): files with the same purpose by other makers.

## Technical specification

### Entries

| Entry | Contents |
|---|---|
| `anycubic_photon_resins.pwsp` | JSON: printer with its size in mm and pixels, resin profiles |
| `print_info.json` | JSON: `print_time`, `volume`, `cost`, `currency` |
| `layers_controller.conf` | JSON: `count` and the list `paras`, one entry per layer |
| `software_info.conf` | JSON: program (`mark`), `Version`, `os`, `opengl` |
| `preview_images/preview_….png` | previews |
| `scene.slice` | binary: bounds of the model and of every layer |
| `layer_images/layer_N.pwszImg` or `.pw0Img` | layer N, from 0 |

An entry in `paras` has `layer_index`, `layer_thickness`, `layer_minheight`, `exposure_time`, `zup_height` and `zup_speed` (the lift). The height of a layer is the sum of the thicknesses up to it.

### `scene.slice`

Little-endian; "float" is a 32-bit floating-point number. x and y are measured from the middle of the screen.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | `ANYCUBIC-PWSZ`, filled with zero bytes |
| 16 | 64 | program that wrote the file, text |
| 80 | 4 | kind of firmware data, 3 by default |
| 84 | 4 | version, 1 |
| 88 | 4 | kind of slicing |
| 92 | 4 | unit: 0 mm, 1 cm, 2 m |
| 96 | 4 | ratio, float |
| 100 | 4 | number of layers |
| 104 | 24 | least x, y, z, then greatest x, y, z; floats |
| 128 | 4 | flags of the model |
| 132 | 256 | zero |
| 388 | 4 | `<---` |
| 392 | 4 | number of layers |
| 396 | … | 64 bytes per layer: height, area, least x and y, greatest x and y (floats), number of objects, largest outline (float), 32 zero bytes |
|  | 4 | `--->` |

### Layers

- **`.pw0Img`:** the grey picture with the run lengths called PW0, which are described with the [older format](../a/anycubic-photon-workshop.md).
- **`.pwszImg`:** outlines instead of pixels:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `{==` and a zero byte |
| 4 | 4 | area, float |
| 8 | 16 | least x and y, greatest x and y; floats |
| 24 | 4 | zero |
| 28 | 4 | number of objects |
| 32 | 4 | `[--` and a zero byte |
| 36 | 4 | zero |
| 40 | 4 | number of lines |
| 44 | 4 | not known |
| 48 | … | 17 bytes per line: x and y of the start, x and y of the end (floats, mm from the middle of the screen), one byte |
|  | 4 | `--]` and a zero byte |
|  | 4 | `==}` and a zero byte |

UVtools draws the lines and fills the closed shapes; an outline inside another is a hole. It calls the last byte of a line `cw`, probably for "clockwise", but doesn't use it.

## Open questions and notes

- The page rests on UVtools; only the outlines of a layer have a second, independent source. That program writes 1 as the last byte of every line.
- UVtools always takes `.pwszImg` first and falls back to `.pw0Img`.

## Sources

- [AnycubicZipFile.cs](https://github.com/sn4k3/UVtools/blob/fbeb05e60e48680b9178d4b7be9667b53d3ec1c6/UVtools.Core/FileFormats/AnycubicZipFile.cs)
- [gerber_to_layer_v2.py](https://github.com/MohammadAliNekouie/Gerber_to_STL_PNG_PWSZIMG/blob/14f12a877ac9306b5e046c32249b824c0f50429b/gerber_to_layer_v2.py)
