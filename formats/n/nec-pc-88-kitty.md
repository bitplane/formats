---
id: nec-pc-88-kitty
name: "NEC PC-88 Kitty"
also_known_as: ["Kitty"]
kinds: ["raster"]
extensions: ["kty", "kt4"]
mime_types: []
platforms: ["NEC PC-88"]
developers: []
first_released: "~1989"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kittyNECPC88"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "documentation", "original software"]
---

# NEC PC-88 Kitty

Packed pictures for NEC's PC-88 computers. `.kty` files are for the PC-88, with 640×200 pixels and 8 colours. `.kt4` files are for the PC-88 VA, with 640×400 pixels and 8 colours.

## How to recognise it

There is no signature. The extensions are `.kty` and `.kt4`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: tiles written over a blank screen, both computers |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description.

## Samples

- [dexvert samples: kittyNECPC88](https://sembiance.com/fileFormatSamples/image/kittyNECPC88/)

## Original software

None recorded yet.

## Related formats

- [MAKIchan](../m/makichan-graphics.md): another way to pack pictures on the same computers

## Technical specification

From RECOIL's source. The picture is cut into small tiles. A tile of 3 bytes holds 4×2 pixels, with one bit for each of the three colours. In `.kt4` files a tile covers 4×4 pixels, and there are two ways to store it: 6 bytes, or 3 bytes with the two pairs of rows filled from them.

The file gives a tile and then the places where it is used: first rectangles, rows and columns, then single places. The byte `FF` ends each list. The places still empty at the end are filled with tiles in reading order.

The screen has 160 × 100 tiles. The three bytes of a tile are blue, red and green; in each, the high half is the upper row and the leftmost pixel is the highest bit. A tile of 4 × 4 pixels has 3 bytes for the upper two rows and 3 for the lower.

A group begins with a byte: 0 or 1 for a tile of 3 bytes (1 in `.kt4`, where it stands twice, one above the other), 2 for a tile of 6 bytes. After the tile come the areas. The first two bytes are, high byte first, two bits for the kind and 14 bits for the place, which is row × 160 + column. Kind 0: right column and bottom row follow; 1: only the right column; 2 or 3: only the bottom row. After `FF` come single places, column and row, until the next `FF`. `FF` in place of a group begins the last part, with one tile for each empty place.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 9459](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9459)
- [RECOIL's list of formats](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/formats.xml)
