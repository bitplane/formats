---
id: pebble-draw-command
name: "Pebble Draw Command"
also_known_as: ["PDC", "PDCI", "PDCS"]
kinds: ["vector", "animation"]
extensions: ["pdc"]
mime_types: []
platforms: ["Pebble smartwatches"]
developers: ["Pebble"]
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

# Pebble Draw Command

Vector pictures and animations for Pebble smartwatches. A picture is a list of paths and circles, each with a line colour and a fill colour, which the watch draws itself.

## How to recognise it

A picture starts with `PDCI`, an animation with `PDCS`. Both use the extension `.pdc`.

## Versions and variants

| Kind | Holds |
|---|---|
| `PDCI` | one picture |
| `PDCS` | a sequence of pictures, each with a time |

Only version 1 was found.

## What opens it

| Program | What it does |
|---|---|
| Pebble firmware 3.0 and later | draws them |
| `svg2pdc.py`, from Pebble's developer pages | makes them from SVG files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Rebble: Pebble Draw Command File Format](https://developer.rebble.io/guides/app-resources/pdc-format/): the whole layout, with every field

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Punto PDC](../p/punto-pdc-embroidery.md): the same ending, an embroidery program's file
- [SVG](../s/scalable-vector-graphics.md): what the files are made from

## Technical specification

All numbers are little-endian. The file starts with 4 letters and the size of everything after those first 8 bytes.

### Picture

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PDCI` |
| 4 | 4 | size of the rest |
| 8 | 1 | version, 1 |
| 9 | 1 | reserved, 0 |
| 10 | 2 | width |
| 12 | 2 | height |
| 14 | | list of commands |

### Animation

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PDCS` |
| 4 | 4 | size of the rest |
| 8 | 1 | version, 1 |
| 9 | 1 | reserved, 0 |
| 10 | 2 | width |
| 12 | 2 | height |
| 14 | 2 | how often it plays: 0 never, `FFFF` for ever |
| 16 | 2 | number of frames, not 0 |
| 18 | | frames |

A frame is a time in milliseconds (2 bytes) and a list of commands. A frame with time 0 is not shown, unless it is the last.

### Commands

The list starts with a 2-byte count, which may not be 0. Each command is:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 1 path, 2 circle, 3 path with finer coordinates |
| 1 | 1 | flags; bit 0: hidden |
| 2 | 1 | line colour |
| 3 | 1 | line width |
| 4 | 1 | fill colour |
| 5 | 2 | path: bit 0 set if it is open. Circle: radius |
| 7 | 2 | number of points |
| 9 | 4 each | points, x then y |

Coordinates are 16-bit numbers with a sign. In the finer path the lowest 3 bits are the fraction, so they count in eighths of a pixel.

## Open questions and notes

- The document calls the colours 8-bit Pebble colours and does not explain them.

## Sources

- Date: no source
- [Rebble: Pebble Draw Command File Format](https://developer.rebble.io/guides/app-resources/pdc-format/)
