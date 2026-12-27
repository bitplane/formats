---
id: print-magic-card-graphic
name: "Print Magic card / graphic"
also_known_as: []
kinds: ["raster"]
extensions: ["pmc", "pmg", "ico"]
mime_types: []
platforms: ["DOS"]
developers: ["Epyx"]
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["printMagicCard", "printMagicGraphic"]
opened_by: "open tool"
status: researched
needs: []
---

# Print Magic card / graphic

Pictures and cards from Print Magic, a program by Epyx for making cards, signs and banners. It came out in 1988 for the Apple II and DOS.

## How to recognise it

Graphics begin `PMGRAF` and cards begin `PMCARD`.

## Versions and variants

| Kind | Extension | Header |
|---|---|---|
| graphic | `.pmg`, `.ico` | 24 bytes |
| card | `.pmc` | 32 bytes |

[Pages and banners](../p/print-magic-page-banner.md) and [fonts](../p/print-magic-font.md) have pages of their own.

## What opens it

| Program | What it does |
|---|---|
| wuimg | reads both graphics and cards |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [wuimg: `pmg.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/pmg.c), with the header layout

## Samples

- [dexvert samples: printMagicCard](https://sembiance.com/fileFormatSamples/image/printMagicCard/)
- [dexvert samples: printMagicGraphic](https://sembiance.com/fileFormatSamples/image/printMagicGraphic/)

## Original software

- [Print Magic](https://archive.org/details/PrintMagic) for DOS (Epyx, 1988), and [another copy](https://archive.org/details/epyx_printmagic)
- [Print Magic on WinWorld](https://winworldpc.com/product/print-magic)

None of them was opened for this page.

## Related formats

- [Print Shop](../p/print-shop-deluxe-library.md): the rival program

## Technical specification

Low byte first. The header gives the width and height; in graphics each is stored less one. The black and white picture is run-length coded: the byte `BF` is followed by a count less one and the byte to repeat.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Print_Magic>
- [wuimg: `src/lib/pmg.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/pmg.c)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Print Magic Graphic; Print Magic Card)
- <https://en.wikipedia.org/wiki/Print_Magic>
