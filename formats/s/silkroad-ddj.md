---
id: silkroad-ddj
name: "DDJ texture (Silkroad Online)"
also_known_as: ["JMXVDDJ"]
kinds: ["texture"]
extensions: [".ddj"]
mime_types: []
platforms: ["Windows"]
developers: ["Joymax"]
first_released: "<=2005"
date_basis: "sourced limit: the year of the game"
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

# DDJ texture (Silkroad Online)

Textures of the online game Silkroad Online. A file is a [DDS file](../d/directdraw-surface.md) with 20 bytes in front.

## How to recognise it

The file starts with the 12 letters `JMXVDDJ 1000`. `DDS ` follows at offset 20.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [JMXVDDJ Converter](https://github.com/JellyBitz/JMXVDDJConverter) | changes DDJ to other picture formats and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [JMXVDDJ](https://github.com/JellyBitz/srodevs-docs/blob/64c96974f77875053df764044acc445e2c815d06/file-formats/jmxvddj.md), srodevs-docs: the layout
- [TrID's list](https://mark0.net/soft-trid-deflist-d.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [BMS mesh (Silkroad Online)](../s/silkroad-bms.md): the meshes of the same game
- [DirectDraw Surface](../d/directdraw-surface.md)

## Technical specification

From srodevs-docs. Numbers are little-endian.

| Offset | Size | Contents |
|---|---|---|
| 0 | 12 | `JMXVDDJ 1000` |
| 12 | 4 | length of the DDS file + 8 |
| 16 | 4 | kind of texture, a number of Direct3D (D3DRESOURCETYPE) |
| 20 | | a whole DDS file |

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/Silkroad_Online)
- [JMXVDDJ](https://github.com/JellyBitz/srodevs-docs/blob/64c96974f77875053df764044acc445e2c815d06/file-formats/jmxvddj.md)
- [TrID's list](https://mark0.net/soft-trid-deflist-d.html)
