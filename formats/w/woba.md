---
id: woba
name: "WOBA"
also_known_as: ["Wrath of Bill Atkinson"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Bill Atkinson", "Apple"]
first_released: "1987"
date_basis: "estimate, with a sourced limit of >=1987"
registry_ids:
  just_solve: "WOBA"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# WOBA

Black-and-white pictures inside HyperCard stacks on the Macintosh, packed by a method of Bill Atkinson's. The format had no name; people who worked it out much later called it "Wrath of Bill Atkinson".

## How to recognise it

The pictures are in blocks of type `BMAP` inside a HyperCard stack. The type is at byte 4 of the block. They are not found as separate files, unless someone took them out of a stack.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| stackimport (C++, open source) | saves the pictures as PBM |
| hypercard4net (C#, open source) | saves the pictures as PNG and can draw simple cards |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Notes: reverse-engineered HyperCard stack format
- [The Definitive Guide to the HyperCard Stack File Format](https://www.kreativekorp.com/swdownload/wildfire/HC%20FILE%20FORMAT%202010.TXT), worked out from files

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MacPaint](../m/macpaint.md): another black-and-white format from the early Macintosh
- [HyperCard stack](../h/hypercard-stack.md): the file that the pictures come from

## Technical specification

From the guide linked above. Numbers have the high byte first.

- A block has a header with the size of the card, the frames of the mask and of the picture, and the sizes of both. The packed mask and the packed picture follow.
- The left and right edges are moved outwards to a multiple of 32 pixels before unpacking.
- The data is a row of instructions. One byte can stand for a whole white or black line, for a line filled with one repeated byte, or for a copy of one of the last three lines.
- Other instructions give some zero bytes and then some plain bytes, until the line is full.
- Some instructions switch on a further step: each line is then combined by XOR with a shifted copy of itself, or with a line above it.

## Open questions and notes

- The date is a limit: HyperCard came out on 11 August 1987.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WOBA), CC0
- <https://github.com/uliwitness/stackimport>
- <https://github.com/giawa/hypercard4net>
- <https://www.kreativekorp.com/swdownload/wildfire/HC%20FILE%20FORMAT%202010.TXT>
- [Wikipedia: HyperCard](https://en.wikipedia.org/wiki/HyperCard)
