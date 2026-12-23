---
id: xbox-xpr0
name: "Xbox XPR0 (XBX)"
also_known_as: []
kinds: ["texture"]
extensions: ["xbx", "xpr"]
mime_types: []
platforms: ["Xbox"]
developers: ["Microsoft"]
first_released: "2001"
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

# Xbox XPR0 (XBX)

A texture file for games on the first Xbox. It was made with Microsoft's development kit. The small pictures that go with saved games are `.xbx` files of this kind.

## How to recognise it

The text `XPR0` at the start.

## Versions and variants

Only `XPR0` was looked into.

## What opens it

| Program | What it does |
|---|---|
| xbxTool | turns the pictures of saved games into [DDS](../d/directdraw-surface.md); no writing yet |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [xboxdevwiki: XPR](https://xboxdevwiki.net/XPR)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DDS](../d/directdraw-surface.md): can hold the same packed textures

## Technical specification

Low byte first. After the signature come the size of the file and the size of the header. Then there is a list of resources, which ends with `FFFFFFFF` (hex). Each has its kind, such as a texture, and the place of its data. For a texture, the same numbers that go to the graphics chip give the format, the width, the height and the number of smaller copies. The header is filled up with `AD` to a multiple of 2048 bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Xbox](https://en.wikipedia.org/wiki/Xbox_%28console%29)
- <https://github.com/faithvoid/xbxtool>
- <https://xboxdevwiki.net/XPR>
