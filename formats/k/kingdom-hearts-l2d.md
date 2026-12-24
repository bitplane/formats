---
id: kingdom-hearts-l2d
name: "L2D menu layout (Kingdom Hearts)"
also_known_as: ["SQ2P", "SP2", "SQ2", "LY2"]
kinds: ["animation", "document, catalogue or container"]
extensions: ["l2d"]
mime_types: []
platforms: ["PlayStation Portable"]
developers: ["Square Enix"]
first_released: "<=2010"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "no known tool"
status: researched
needs: ["date", "software that opens it", "samples", "original software"]
---

# L2D menu layout (Kingdom Hearts)

The menus and signs on the screen of Kingdom Hearts Birth by Sleep. One file holds the pictures, the sprites cut from them, the way the sprites move, and the layout of the screen.

## How to recognise it

Begins with the text `L2D@`.

## Versions and variants

None recorded.

## What opens it

None known.

## Documentation

- [OpenKh: L2D Format](https://openkh.dev/bbs/file/type/l2d.html): the only source

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TIM2](../t/tim2.md): the pictures
- [TXA texture animation (Kingdom Hearts)](../k/kingdom-hearts-txa.md): the moving textures of the same game

## Technical specification

Numbers have 4 bytes if nothing else is said. The byte order isn't given.

**`L2D@`** (64 bytes): signature, version, date (8 letters), name (4 letters), 12 unused bytes. At 0x20 number and place of the sprite packs, at 0x28 the place of the layout, at 0x2C the size of the file.

**`SQ2P`**, a sprite pack: at 0x10 the places of the sprites (`SP2@`), of the movements (`SQ2@`) and of the pictures (TIM2).

**`SP2@`** has three lists, with number and place from 0x10 on:

- part (24 bytes): two corners in the picture (u and v, 2 bytes each) and four colours for the corners
- group (12 bytes): two corners on the screen (x and y, 2 bytes each), number of the part (2), flags (2)
- sprite (4 bytes): how many groups and the first one, 2 bytes each

**`SQ2@`** has four lists, with number and place from 0x10 on:

- sequence (8 bytes): first control, number of controls (2), layer (2)
- control (16 bytes): last frame, frame to go back to, first animation, repeats (2), number of animations (2)
- animation (24 bytes): last frame, sprite (2), start of its keys (2), 11 bytes for the keys, kind, how it is mixed with the background (0 cover, 1 add, 2 subtract), flags, number for cutting off, depth
- key (12 bytes): time in floating point, value (4), 4 bytes of data

A key can move the base, the shift, rotation, scale or colour.

**The layout** has the lists of layouts, controls, nodes, letters and texts. A node (32 bytes) puts a sequence at an x and y, and can have a parent whose movement and colour it follows.

## Open questions and notes

- The document gives `SQ2P` as the signature of the layout as well. That may be a mistake.

## Sources

- Date: <https://en.wikipedia.org/wiki/Kingdom_Hearts_Birth_by_Sleep>
- [OpenKh: L2D Format](https://openkh.dev/bbs/file/type/l2d.html)
