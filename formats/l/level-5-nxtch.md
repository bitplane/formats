---
id: level-5-nxtch
name: "NXTCH texture (Level-5)"
also_known_as: []
kinds: ["texture"]
extensions: ["nxtch"]
mime_types: []
platforms: ["Nintendo Switch"]
developers: ["Level-5"]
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
needs: ["date", "samples", "original software"]
---

# NXTCH texture (Level-5)

The textures of some games by Level-5 on the Nintendo Switch. One file is one picture with its mipmaps.

## How to recognise it

Begins with the text `NXTCH`, mostly `NXTCH000`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/Switch/Image/Nxtch.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Nxtch.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/Switch/Image/Nxtch.cs) and [`NxtchSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/Switch/Image/NxtchSupport.cs): the only reader found

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for Yo-kai Watch 4, Layton's Mystery Journey, Megaton Musashi, Snack World and Inazuma Eleven: Victory Road, and has no copy of the Switch games. The start page of the maker's site offers no download.

## Related formats

- [Nintendo Switch BNTX](../n/nintendo-switch-bntx.md): Nintendo's own texture file for the console

## Technical specification

Numbers have 4 bytes, low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | `NXTCH000` (8 bytes) |
| 0x08 | size of the picture data |
| 0x0C | not known, 2 numbers |
| 0x14 | width |
| 0x18 | height |
| 0x1C | not known, 2 numbers |
| 0x24 | format |
| 0x28 | number of mipmaps, with the picture itself |
| 0x2C | size of the picture data again |
| 0x30 | where each mipmap begins, counted from 0x100 |
| 0x74 | how high the blocks of the graphics chip are |
| 0x100 | the picture data |

Formats: 0x25 is 32 bits, 0x42 is BC1, 0x44 is BC3, 0x4D is BC7. The pixels are in the block order of the console.

## Open questions and notes

- For the smaller pictures the reader doesn't add the 0x100. That looks like a slip.

## Sources

- Date: no source
- [Kuriimu2, `Nxtch.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/Switch/Image/Nxtch.cs)
- [`NxtchSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/Switch/Image/NxtchSupport.cs)
