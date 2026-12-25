---
id: g-code-3d-printing
name: "G-code (3D printing)"
also_known_as: ["G-code", "RS-274", "ISO 6983", "GCO"]
kinds: ["3D model or scene"]
extensions: ["gcode", "gco", "g", "nc"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Electronic Industries Association"]
first_released: "1963"
date_basis: "the first standard, RS-274, https://en.wikipedia.org/wiki/G-code"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# G-code (3D printing)

A text with commands for a machine: move here, at this speed, switch that on. The language comes from machine tools and was first standardised in 1963 as RS-274, later as ISO 6983. Most 3D printers use it too. A slicer cuts a model into layers and writes the path of the nozzle as G-code. The file therefore holds no model, only the movements, but the shape can be drawn from them. This page is about the files for 3D printers.

## How to recognise it

- There is no signature. Typical are many lines that begin with `G0` or `G1` and hold `X`, `Y`, `Z`, `E` and `F`, each with a number.
- Files from slicers mostly begin with comments, lines with `;`, which name the program.
- In files for machine tools the first line may be a single `%`, and there is no `E`.

## Versions and variants

- **Machine tools:** each maker of controls has its own additions. The standards RS-274-D and ISO 6983-1 are sold and were not opened for this page.
- **3D printers:** each firmware has its own commands; the common base is `G0`, `G1` and a letter `E` for the filament.
- **Binary:** [Binary G-code (BGCODE)](../b/binary-g-code-bgcode.md) by Prusa, and [MakerBot S3G and X3G toolpath](../m/makerbot-s3g-x3g.md) for MakerBot's older printers.

## What opens it

| Program | What it does |
|---|---|
| [PrusaSlicer](https://github.com/prusa3d/PrusaSlicer) | writes and shows files for 3D printers |
| [Marlin](https://github.com/MarlinFirmware/Marlin) | firmware for printers; carries the commands out |
| [LinuxCNC](https://linuxcnc.org/) | control program for machine tools |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [G-code overview](https://linuxcnc.org/docs/html/gcode/overview.html) of LinuxCNC: the rules of the language, for machine tools.
- [G-codes](https://linuxcnc.org/docs/html/gcode/g-code.html) of LinuxCNC: the commands with `G` one by one.
- [queue.cpp](https://github.com/MarlinFirmware/Marlin/blob/d26cd3515bf55452467168c04bfe0a1c9ec3bcf7/Marlin/src/gcode/queue.cpp) and [parser.cpp](https://github.com/MarlinFirmware/Marlin/blob/d26cd3515bf55452467168c04bfe0a1c9ec3bcf7/Marlin/src/gcode/parser.cpp) in Marlin: how a printer reads the lines.
- [Thumbnails.hpp](https://github.com/prusa3d/PrusaSlicer/blob/e0f7263a4c8d3574ff9ab09b08363be55ef17da3/src/libslic3r/GCode/Thumbnails.hpp) and [Thumbnails.cpp](https://github.com/prusa3d/PrusaSlicer/blob/e0f7263a4c8d3574ff9ab09b08363be55ef17da3/src/libslic3r/GCode/Thumbnails.cpp) in PrusaSlicer 2.6.0: pictures in the comments.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MakerBot instruction file](../m/makerbot-instruction-file.md): movements in JSON.
- [Chitubox sliced model (CTB, CBDDLP)](../c/chitubox-ctb-cbddlp.md): layers as pictures, for resin printers.
- [Resin printer ZIP with G-code](../r/resin-printer-g-code-zip.md): commands and layer pictures in one archive.

## Technical specification

### Lines

A line is a list of words. A word is a letter and a number, such as `X12.5`. Upper and lower case mean the same. LinuxCNC allows spaces anywhere, even within a number. A line may begin with `N` and a line number.

A comment begins with `;` and goes to the end of the line, or stands in round brackets. Marlin treats the brackets as a comment only if it was built that way.

| Word | Meaning |
|---|---|
| `G0`, `G1` | straight move to `X`, `Y`, `Z`. `G0` goes as fast as possible, `G1` at the speed `F` |
| `G2`, `G3` | arc, clockwise or against the clock; `I` and `J` give the way from the start to the centre in x and y, or `R` the radius |
| `G20`, `G21` | inches or millimetres from here on |
| `G28` | to a stored position; on printers, home to the end stops |
| `G90`, `G91` | positions are absolute, or relative to the last one |
| `G92` | declares the present position to be the given one |
| `E` | on printers: position of the filament |
| `F` | speed, in units for each minute |
| `M…` | switches and settings, such as temperatures and fans |
| `T…` | choice of the tool |

A value stays as it is until it is changed, so a line often holds only what is new.

### Check value

A line sent to a printer may end with `*` and a number. In Marlin this number is the XOR of all bytes before the `*`, and such a line must also have a line number.

### Pictures

PrusaSlicer stores small pictures of the model in comments near the start:

```
; thumbnail begin 160x120 2345
; … text in base64 …
; thumbnail end
```

The numbers are the width, the height and the length of the base64 text. A line holds up to 78 characters of it. The word is `thumbnail` for PNG, `thumbnail_JPG` for JPEG and `thumbnail_QOI` for QOI.

## Open questions and notes

- The wiki of the RepRap project (reprap.org) and the documentation of Marlin (marlinfw.org) describe the commands of 3D printers. Both refuse automatic readers and were not opened for this page. The meaning of the commands in the table comes from LinuxCNC.
- What a command does depends on the firmware. A file made for one printer may do harm on another.

## Sources

- [G-code overview](https://linuxcnc.org/docs/html/gcode/overview.html)
- [G-codes](https://linuxcnc.org/docs/html/gcode/g-code.html)
- [queue.cpp](https://github.com/MarlinFirmware/Marlin/blob/d26cd3515bf55452467168c04bfe0a1c9ec3bcf7/Marlin/src/gcode/queue.cpp)
- [parser.cpp](https://github.com/MarlinFirmware/Marlin/blob/d26cd3515bf55452467168c04bfe0a1c9ec3bcf7/Marlin/src/gcode/parser.cpp)
- [Thumbnails.hpp](https://github.com/prusa3d/PrusaSlicer/blob/e0f7263a4c8d3574ff9ab09b08363be55ef17da3/src/libslic3r/GCode/Thumbnails.hpp)
- [Thumbnails.cpp](https://github.com/prusa3d/PrusaSlicer/blob/e0f7263a4c8d3574ff9ab09b08363be55ef17da3/src/libslic3r/GCode/Thumbnails.cpp)
