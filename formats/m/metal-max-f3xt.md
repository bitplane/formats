---
id: metal-max-f3xt
name: "F3XT texture (Metal Max 4)"
also_known_as: []
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Cattle Call"]
first_released: "<=2013"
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

# F3XT texture (Metal Max 4)

The textures of the role-playing game Metal Max 4 on the Nintendo 3DS. One file is one picture in a format of the console.

## How to recognise it

Begins with the text `F3XT`. In a packed file the text comes a few bytes later.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Kadokawa/plugin_cattle_call/Images/F3xt.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `F3xt.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Kadokawa/plugin_cattle_call/Images/F3xt.cs): the only reader found

## Samples

None recorded yet.

## Original software

- [Metal Max 4: Moonlight Diva, extra content](https://archive.org/details/mm-4-dlc-patch) (Nintendo 3DS). Changed copy: repaired, because the public copies were damaged; no unchanged copy was found

It isn't known whether the extra content has such pictures. The game itself was not found on archive.org. It was not opened for this page.

## Related formats

- [CHNK texture (Metal Max 3)](../m/metal-max-chnk.md): the texture of the game before
- [Nintendo 3DS CTPK](../n/nintendo-3ds-ctpk.md): Nintendo's own texture file for the console

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `F3XT` |
| 0x04 | 4 | number of entries |
| 0x08 | 2 | format |
| 0x0A | 1 + 1 | power of two of width and of height |
| 0x0C | 2 + 2 | width, height |
| 0x10 | 2 + 2 | stored width, stored height |
| 0x14 | 4 | where the pixels begin |

The formats are the numbers from 0 to 13 of the console: 0 is 32 bits, 1 is 24 bits, 2 is 16 bits with 5 for a colour and 1 of alpha, 3 is 16 bits with 5, 6 and 5, 4 is 16 bits with 4 for each part, 5 is grey and alpha with 8 bits each, 6 is two channels of 8 bits, 7 is 8 bits of grey, 8 is 8 bits of alpha, 9 is grey and alpha with 4 bits each, 10 is 4 bits of grey, 11 is 4 bits of alpha, 12 is ETC1, 13 is ETC1 with alpha. The pixels are in tiles of 8 × 8, one row of tiles after the other. Inside a tile the bits of x and y are mixed, with x in the lowest bit.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia, Metal Max 4](https://en.wikipedia.org/wiki/Metal_Max_4): the game came out in 2013
- [Kuriimu2, `F3xt.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Kadokawa/plugin_cattle_call/Images/F3xt.cs)
