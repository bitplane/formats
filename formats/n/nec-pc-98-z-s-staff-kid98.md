---
id: nec-pc-98-z-s-staff-kid98
name: "NEC PC-98 Z's Staff Kid98 (ZIM)"
also_known_as: ["ZIM"]
kinds: ["raster"]
extensions: ["zim"]
mime_types: []
platforms: ["NEC PC-98"]
developers: []
first_released: "~1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zim"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "documentation"]
---

# NEC PC-98 Z's Staff Kid98 (ZIM)

Pictures from Z's Staff Kid98, a paint program for NEC's PC-98 computers. They have 16 colours and are packed.

## How to recognise it

Begins with the text `FORMAT-A`. The extension is `.zim`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: header FORMAT-A, packed 16 colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description.

## Samples

- [dexvert samples: zim](https://sembiance.com/fileFormatSamples/image/zim/)

## Original software

Not looked for beyond a search by title. RECOIL's list names the program only.

## Related formats

- Unpacked pictures of the same computers have no page of their own, because only outlines are known. Z's Staff Kid also wrote each colour plane to a file of its own, with the endings `.B1`, `.R1`, `.G1` and `.E1`. `.BLK` files, screen saves of Alice Soft's games among other things, are copies of the screen memory: 640 x 400 pixels, 4 bits each. `.FRM` files, from the paint program Esquisse among others, have the same size and take their colours from a `.PAL` file next to them. The order of the planes is not given for either.

## Technical specification

From RECOIL's source. The header is 512 bytes, and the number at byte 506 says how many 2-byte words follow it before the picture. The picture has its own short header with the width and height, each written as one less. A palette of 16 colours may follow, with 4 bytes for each colour in the order blue, red, green and one byte not used. Without it, RECOIL uses standard colours.

The width is at offset 4 of the picture's header, the height at 6. The palette follows at 24 if the 2 bytes before it are not zero. Then come a number of 2-byte words to skip (2 bytes), and the blocks.

A block has the number of pixels (0 ends the picture), x, y, the length of the packed data and the number of unpacked bytes, 2 bytes each, low byte first. The length counts from after its own two bytes. The pixels go straight on from x, y, over the ends of rows. Parts without a block have colour 0.

The packed data begin with one byte. Its 8 bits, highest first, say which of 8 further bytes are stored; the others are 0. The bits of those 8 say the same for 64 bytes, and the bits of those for the unpacked bytes. Then every byte is combined by exclusive or with the one before it as already worked out, from the second on, and after that once more with the byte two places before, from the third on. The result is four planes one after the other, the first for the highest bit of the colour, with the leftmost pixel in the highest bit.

## Open questions and notes

- The way of packing is only outlined above. Besides the flag bits, each byte is combined with bytes before it (exclusive or). RECOIL's source has the details.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 9807](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9807)
- [BIN2IMG](https://www.vector.co.jp/soft/dos/art/se007627.html): `.B1`, `.R1`, `.G1` and `.E1`
- [Picture Fan's list of formats](https://iooiau.net/picturefan/help/formats.html): `.BLK` and `.FRM`
