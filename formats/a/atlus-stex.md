---
id: atlus-stex
name: "STEX texture (Atlus)"
also_known_as: []
kinds: ["texture"]
extensions: ["stex"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Atlus"]
first_released: "<=2012"
date_basis: "sourced limit: the year of a game"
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

# STEX texture (Atlus)

The textures of games by Atlus on the Nintendo 3DS, such as Etrian Odyssey IV and Shin Megami Tensei IV. One file is one picture. There are two versions, with and without a name.

## How to recognise it

Begins with the text `STEX`. At offset 8 stands the number 3553 (0x0DE1).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Atlus/plugin_atlus/N3DS/Image/Stex.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |
| [Scarlet](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/STEX.cs) (Windows) | converts to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Stex.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Atlus/plugin_atlus/N3DS/Image/Stex.cs)
- [Scarlet, `STEX.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/STEX.cs): the reader that knows both versions

## Samples

None recorded yet.

## Original software

- [Etrian Odyssey IV: Legends of the Titan](https://archive.org/details/etrian-odyssey-iv-legends-of-the-titan-usa), for the Nintendo 3DS
- [Shin Megami Tensei IV](https://archive.org/details/3ds-shin-megami-tensei-iv-usa-with-update-dlc), for the Nintendo 3DS

None of them was opened for this page.

## Related formats

- [TMX texture (Atlus)](../a/atlus-tmx.md): the textures of the same maker on the PlayStation 2
- [CTX 10 texture (Kadokawa)](../k/kadokawa-ctx.md) and [CTXB texture (Grezzo)](../g/grezzo-ctxb.md): other textures of the console that use the same numbers for the format

## Technical specification

Numbers have 4 bytes, low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | `STEX` |
| 0x04 | mostly 0, sometimes 1 |
| 0x08 | 3553, the number OpenGL has for a flat texture |
| 0x0C | width |
| 0x10 | height |
| 0x14 | type of a pixel |
| 0x18 | order of the parts of a pixel |
| 0x1C | size of the pixels |

In the newer version the place of the pixels follows (0x80), a number that isn't known, and the name. In the older one the pixels begin at once, at 0x20.

The numbers for type and order are the same as in [CTX 10 texture (Kadokawa)](../k/kadokawa-ctx.md). The pixels are in tiles of 8 × 8, one row of tiles after the other.

## Open questions and notes

- The size of the pixels in the header is sometimes wrong. Scarlet then reads up to the end of the file.

## Sources

- Date: [Wikipedia, Etrian Odyssey IV](https://en.wikipedia.org/wiki/Etrian_Odyssey_IV:_Legends_of_the_Titan): the game came out in 2012
- [Kuriimu2, `Stex.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Atlus/plugin_atlus/N3DS/Image/Stex.cs)
- [Scarlet, `STEX.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/STEX.cs)
