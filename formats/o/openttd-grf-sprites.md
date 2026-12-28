---
id: openttd-grf-sprites
name: "OpenTTD GRF sprites"
also_known_as: ["NewGRF"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["grf", "obg"]
mime_types: []
platforms: []
developers: []
first_released: "2004"
date_basis: "sourced limit: the year of the first version of the program"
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

# OpenTTD GRF sprites

Graphics and rules for the game OpenTTD and for TTDPatch, an add-on for Transport Tycoon Deluxe. The pictures are small drawings of trains, houses, land and so on.

## How to recognise it

Files of container version 2 begin with `00 00 47 52 46 82 0D 0A 1A 0A`. Version 1 has no header. The extension is `.grf`.

A whole set of basic graphics also has a text file with the extension `.obg`, which starts with the section `[metadata]`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Container 1 | not found | No header; 256 colours; the only kind that TTDPatch and OpenTTD before 1.2 can read | [grfcodec](https://github.com/OpenTTD/grfcodec/blob/d3a0d94e00096699f578d6c37656424608577395/docs/grf.txt), [GRFSpecs](https://newgrf-specs.tt-wiki.net/wiki/RealSprites) |
| Container 2 | not found | A header, true colour, transparency, and pictures for several zoom levels | [grfcodec](https://github.com/OpenTTD/grfcodec/blob/d3a0d94e00096699f578d6c37656424608577395/docs/grf.txt) |

## What opens it

| Program | What it does |
|---|---|
| [grfcodec](https://github.com/OpenTTD/grfcodec) | the project's own tool; takes files apart into PNG or PCX pictures and puts them together |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Format of a GRF file](https://github.com/OpenTTD/grfcodec/blob/d3a0d94e00096699f578d6c37656424608577395/docs/grf.txt), grfcodec: the full layout
- [Real sprites](https://newgrf-specs.tt-wiki.net/wiki/RealSprites), GRFSpecs wiki
- [Format of OpenTTD's baseset graphics metadata](https://github.com/OpenTTD/OpenTTD/blob/37bd2743beee259eee9b4f74b8a2f9c44cef1c2f/docs/obg_format.txt), OpenTTD: the `.obg` file

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Numbers are little-endian. The file is a row of entries, called sprites. Some have pictures and others have rules.

A picture has its height, width and two offsets, and then packed pixels. In version 1 a pixel is a number in the game's palette. In version 2 it can have red, green, blue, transparency and a palette number. Pictures with empty areas store only the filled parts of each line.

### The `.obg` file

It describes a set that replaces all the basic graphics of the game. The pictures themselves are in the `.grf` files that it names. It is a text file with four sections:

| Section | What it holds |
|---|---|
| `[metadata]` | name, a short name of four characters, version, description (also in other languages), palette (`DOS` or `Windows`), blitter (`8bpp` or `32bpp`) and an address for more information |
| `[files]` | names of the six GRF files: `base`, `logos`, `arctic`, `tropical`, `toyland`, `extra` |
| `[md5s]` | the MD5 sum of each of these files |
| `[origin]` | text shown when a file is missing or damaged |

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/OpenTTD>
- <https://github.com/OpenTTD/grfcodec>
- <https://github.com/OpenTTD/grfcodec/blob/d3a0d94e00096699f578d6c37656424608577395/docs/grf.txt>
- <https://newgrf-specs.tt-wiki.net/wiki/RealSprites>
- <https://github.com/OpenTTD/OpenTTD/blob/37bd2743beee259eee9b4f74b8a2f9c44cef1c2f/docs/obg_format.txt>
- [TrID's definitions](https://mark0.net/soft-trid-deflist.html)
