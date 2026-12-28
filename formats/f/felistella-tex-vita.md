---
id: felistella-tex-vita
name: "TEX_VITA texture (Seven Pirates)"
also_known_as: []
kinds: ["texture"]
extensions: ["tex_vita"]
mime_types: []
platforms: ["PlayStation Vita"]
developers: ["Felistella"]
first_released: "<=2016"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# TEX_VITA texture (Seven Pirates)

The textures of the game Genkai Tokki: Seven Pirates on the PlayStation Vita. One file is one picture of 32 bits for a pixel, without compression.

## How to recognise it

There is no signature. The ending is `.tex_vita`, and the third number of four bytes is the size of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Felistella/plugin_felistella/Images/Tex.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Tex.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Felistella/plugin_felistella/Images/Tex.cs): the only reader found

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Seven Pirates" and "Genkai Tokki", for the maker's name too. No site of the maker is known.

## Related formats

- [TID texture (Hyperdimension Neptunia)](../c/compile-heart-tid.md): the older textures of games by the same studios

## Technical specification

Numbers have the low byte first. Each field of the first table has 4 bytes.

| Offset | Meaning |
|---|---|
| 0x00 | not known, 2 numbers |
| 0x08 | size of the file |
| 0x0C | not known |
| 0x10 | size of the header |
| 0x14 | where the picture data begins |
| 0x18 | size of the picture data |
| 0x1C | zero |
| 0x20 | where the entry of the picture is |
| 0x24 | not known |

| Offset in the entry | Size | Meaning |
|---|---|---|
| 0x00 | 4 | not known |
| 0x04 | 2 | width |
| 0x06 | 2 | height |
| 0x08 | 4 | where the pixels begin, from the start of the file |
| 0x0C | 4 | size of the pixels |

The pixels have 4 bytes each, red, green, blue and alpha, row by row from the top.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia, Genkai Tokki: Seven Pirates](https://en.wikipedia.org/wiki/Genkai_Tokki:_Seven_Pirates): the game came out in 2016
- [Kuriimu2, `Tex.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Felistella/plugin_felistella/Images/Tex.cs)
