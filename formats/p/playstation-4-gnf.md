---
id: playstation-4-gnf
name: "PlayStation 4 GNF"
also_known_as: []
kinds: ["texture"]
extensions: ["gnf"]
mime_types: []
platforms: ["PlayStation 4"]
developers: ["Sony"]
first_released: "2013"
date_basis: "sourced limit: the year the console came out"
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

# PlayStation 4 GNF

A texture file used in PlayStation 4 games.

## How to recognise it

Begins `GNF` and a space (Scarlet).

## Versions and variants

PNGCrushCS found version number 2 in every file it knew.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: header after Scarlet's MIT reader, tiling after AMD addrlib; not independently checked |
| Scarlet | has a reader, part of a C# library for game files; converts to PNG |

PNGCrushCS says its layout came from: published spec (AMD's ISA documents and Scarlet's reader; two real files).

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Scarlet: `GNF.cs`](https://github.com/xdanieldzd/Scarlet/blob/master/Scarlet.IO.ImageFormats/GNF.cs)
- [PNGCrushCS: SPEC.md](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Gnf/SPEC.md): a fuller layout, worked out from Scarlet's reader and AMD's published documents

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [GTF](../p/playstation-3-gtf.md): the PlayStation 3 texture file

## Technical specification

Low byte first. A small header is followed by a 32-byte description for each texture, in the form the graphics chip uses, and then the texture data. Pixels can be plain or in one of the BC block compressions, and are often stored in tiles. The tiling is only described by PNGCrushCS.

## Open questions and notes

- The date is that of the console.

## Sources

- Date: <https://en.wikipedia.org/wiki/PlayStation_4>
- <https://github.com/Hawkynt/PNGCrushCS/tree/main/Hawkynt.FileFormats.Images/Formats/Gnf>
- <https://github.com/xdanieldzd/Scarlet/blob/master/Scarlet.IO.ImageFormats/GNF.cs>
