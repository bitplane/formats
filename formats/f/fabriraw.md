---
id: fabriraw
name: "FabriRAW"
also_known_as: ["FRAW"]
kinds: ["camera raw"]
extensions: ["fraw", "frw", "fset"]
mime_types: ["image/vnd.fabrictd.fraw"]
platforms: []
developers: ["FabriCTD"]
first_released: "2026"
date_basis: "sourced; the year of the registration"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: []
---

# FabriRAW

An open format for camera raw pictures, made by FabriCTD. It keeps the values from the camera's sensor as they are, with the settings for developing the picture next to them.

## How to recognise it

Begins with `46 52 41 57 0D 0A 1A 0A` (`FRAW`, then line ends that show damage from text conversion). The extension is `.fraw`, or `.frw` where only three letters are possible.

## Versions and variants

Version 1.0. A second kind of file, `.fset`, holds a burst of `.fraw` pictures and begins with `FSET` and the same four bytes.

## What opens it

| Program | What it does |
|---|---|
| [fabriraw](https://github.com/FabriCTD/fabriraw) (open source, C++ and Python) | the maker's own library; reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FabriRAW specification 1.0](https://github.com/FabriCTD/fabriraw/blob/v0.1.0/docs/SPEC.md), in Spanish

## Samples

The specification says that exact test files are published with it; they were not looked at.

## Original software

- [fabriraw](https://github.com/FabriCTD/fabriraw) with the command-line tool `ctd-raw`; CTD Photo Studio uses the format too

## Related formats

None known.

## Technical specification

Numbers have the low byte first. After the beginning come blocks. Each has a 4-letter name, 32 bits of flags, a 64-bit length, the data and a CRC-32 checksum of the name and the data. Flag 1 means that a program that doesn't know the block must not open the file.

| Block | Contents |
|---|---|
| `HEAD` | first and required, 64 bytes: version, width and height, real bits for each sample (10 to 16), colour pattern, packing (0 none, 1 zlib), direction, black and white levels, crop |
| `META` | camera, lens and exposure as JSON |
| `COLR` | required, 112 bytes: white balance and colour matrices |
| `THMB` | small picture, JPEG or plain RGB |
| `DATA` | required, row by row: the sensor values, always 16 bits each, in a 2 × 2 Bayer pattern |
| `DEV ` | settings for developing the picture, as JSON |
| `END ` | last and required, empty |

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.iana.org/assignments/media-types/image/vnd.fabrictd.fraw> (registered on 17 December 2026)
- <https://github.com/FabriCTD/fabriraw/blob/v0.1.0/docs/SPEC.md>
