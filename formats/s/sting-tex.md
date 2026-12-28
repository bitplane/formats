---
id: sting-tex
name: "TEX texture (Sting Entertainment)"
also_known_as: []
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["PlayStation Vita", "Windows"]
developers: ["Sting Entertainment"]
first_released: "<=2013"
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

# TEX texture (Sting Entertainment)

The textures of games by the Japanese studio Sting: Dungeon Travelers 2, and Dokapon! Sword of Fury on the PC. The picture is either a whole PNG file or packed pixels with a palette. The two games have different heads. The same texture block also sits inside the animations and maps of Dokapon.

## How to recognise it

Begins with the text `Texture`. In Dungeon Travelers 2 a space follows, in Dokapon zeros up to 20 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/StingEntertainment/plugin_sting_entertainment/Images/Tex.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture (Dungeon Travelers 2) |
| [Dokapon! Sword of Fury Modding Tools](https://github.com/DiNaSoR/dokaponsof) (Windows) | shows and exports the pictures (Dokapon) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Tex.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/StingEntertainment/plugin_sting_entertainment/Images/Tex.cs) and its [unpacker](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/src/lib/Kompression/Decoder/StingLzDecoder.cs)
- [Dokapon tools, animation format](https://dinasor.github.io/dokaponsof/docs/technical/spranm-format.html) and [compression](https://dinasor.github.io/dokaponsof/docs/technical/lz77-compression.html): the texture block of Dokapon, and the three ways of packing

## Samples

None recorded yet.

## Original software

- [Dokapon! Sword of Fury](https://store.steampowered.com/app/3077020), Windows, 2025, for sale at Steam
- [Dungeon Travelers 2](https://archive.org/details/dungeon-travelers-2-ouritsu-toshokan-to-mamono-no-fuuin), PlayStation Portable, Japan, 2013. Whether its files are the same as on the PlayStation Vita is unproven

## Related formats

- [SPRANM sprite animation (Dokapon! Sword of Fury)](../d/dokapon-spranm.md) and [MPD cell map (Dokapon! Sword of Fury)](../d/dokapon-mpd.md): files with this block inside

## Technical specification

Numbers have the low byte first.

| Dungeon Travelers 2 | Dokapon | Meaning |
|---|---|---|
| 0x00, 8 bytes | 0x00, 20 bytes | name |
| 0x08 | 0x14 | size of the block |
| 0x0C, not known | 0x18 | kind: 0x4000 is PNG, 0x0080 is packed pixels |
| | 0x1C | not known |
| 0x10 | 0x20 | size of the data |
| 0x14, 4 bytes | 0x24, 2 bytes | width |
| 0x18, 4 bytes | 0x26, 2 bytes | height |
| 0x1C | 0x28 | data |

Without a note, a field has 4 bytes.

The data is a PNG file, or it begins with the text `LZ77`. Unpacked, it gives width × height bytes of pixels. In Dungeon Travelers 2 the palette follows them, 256 colours of red, green, blue and alpha. In Dokapon the palette is in another block.

The packing:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `LZ77` |
| 0x04 | 4 | size after unpacking |
| 0x08 | 4 | number of steps |
| 0x0C | 4 | where the data bytes begin |
| 0x10 | | the flags, one bit for each step, highest bit first |

A step with flag 0 copies one byte from the data. A step with flag 1 takes two bytes: the distance back (1 is the byte before), and the number of bytes to copy less 3.

A whole `.tex` file of Dokapon can also be packed in a second way, with the same four letters at the start. There the size after unpacking is at 0x08, and at 0x0C is the place of a part that isn't packed, or 0. From 0x10 on, one byte with 8 flags, highest first, is followed by its 8 steps. A step with flag 1 has two bytes: the high 4 bits are the length less 3, the other 12 bits the distance less 1.

After the texture block the files of Dokapon have a block `Parts` with the rectangles in the picture. It is described with [SPRANM sprite animation (Dokapon! Sword of Fury)](../d/dokapon-spranm.md).

## Open questions and notes

- The two projects worked out the first way of packing on their own and agree.
- The tools for Dokapon were partly written with an AI helper.

## Sources

- Date: [Wikipedia, Dungeon Travelers 2](https://en.wikipedia.org/wiki/Dungeon_Travelers_2): the first version came out in 2013. The reader doesn't say which one it is for
- [Kuriimu2, `Tex.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/StingEntertainment/plugin_sting_entertainment/Images/Tex.cs)
- [unpacker](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/src/lib/Kompression/Decoder/StingLzDecoder.cs)
- [Dokapon tools, animation format](https://dinasor.github.io/dokaponsof/docs/technical/spranm-format.html)
- [compression](https://dinasor.github.io/dokaponsof/docs/technical/lz77-compression.html)
