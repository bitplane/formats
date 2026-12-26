---
id: hypercard-stack
name: "HyperCard stack"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS", "Apple IIGS"]
developers: ["Apple"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: "HyperCard stack"
  pronom: ["fmt/1490"]
  wikidata: ["Q27996244"]
  loc: ["fdd000537"]
  dexvert: ["hypercard"]
opened_by: "open tool"
status: researched
needs: []
---

# HyperCard stack

Stacks of cards from HyperCard, Bill Atkinson's program for the Macintosh. Every card can have black-and-white pictures, texts, buttons and small programs. Many early multimedia works and games were made with it.

## How to recognise it

The letters `STAK` at offset 4, then `FF FF FF FF`. On a Macintosh the file type is `STAK`. There is usually no extension. A stack that was wrapped as MacBinary for another computer has the file type `STAK` at offset 65, and often the ending `.bin`.

## Versions and variants

A number in the first block says which version wrote the stack:

| Number | HyperCard |
|---|---|
| 1 to 7 | 1.x before its release |
| 8 | 1.x |
| 9 | 2.x before its release |
| 10 | 2.x |

HyperCard also came out for the Apple IIGS. Whether its stacks are the same was not checked.

## What opens it

| Program | What it does |
|---|---|
| [stackimport](https://github.com/uliwitness/stackimport) (open source) | reads a stack and writes its parts as XML and PBM pictures |
| hypercard_dasm, in [resource_dasm](https://github.com/fuzziqersoftware/resource_dasm) (open source) | used by dexvert |
| [hypercard4net](https://github.com/giawa/hypercard4net) (open source, C#) | pieces of a reader and player |
| LiveCode | imports stacks; the wiki says that this fails since version 7 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The Definitive Guide to the HyperCard Stack File Format](https://www.kreativekorp.com/swdownload/wildfire/HC%20FILE%20FORMAT%202010.TXT), by Rebecca Bettencourt, for HyperCard 2.0 to 2.4.1

## Samples

- [dexvert samples: hypercard](https://sembiance.com/fileFormatSamples/archive/hypercard/)
- [HyperCard stacks at the Internet Archive](https://archive.org/details/hypercardstacks) (not checked)

## Original software

- [HyperCard](https://winworldpc.com/product/hypercard) at WinWorld: versions 1.x and 2.x for the Macintosh, and 1.1 for the Apple IIGS

## Related formats

- [WOBA](../w/woba.md): the packing of the pictures

## Technical specification

A row of blocks. Each has its size (32 bits, high byte first), a 4-letter name and a number. The first four are `STAK`, `MAST`, `LIST` and `PAGE`, and `TAIL` is the last. Cards are in `CARD` blocks and their backgrounds in `BKGD` blocks.

The picture of a card or background is a `BMAP` block. It has the rectangle of the card, one for the mask and one for the picture, the sizes of both, and then the mask and the picture packed with [WOBA](../w/woba.md). More graphics, fonts, icons and sounds can be in the Macintosh resource fork of the file, so they are lost when only the main part is copied.

## Open questions and notes

None recorded yet.

## Sources

- Date: [PRONOM fmt/1490](https://pronom.nationalarchives.gov.uk/fmt/1490) (first released by Apple in 1987)
- <https://www.kreativekorp.com/swdownload/wildfire/HC%20FILE%20FORMAT%202010.TXT>
- <https://fileformats.archiveteam.org/wiki/HyperCard_stack>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Mac HyperCard stack (MacBinary)`
- [TrID: Mac HyperCard stack (MacBinary)](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/macbin-stak.trid.xml)
