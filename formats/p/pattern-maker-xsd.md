---
id: pattern-maker-xsd
name: "Pattern Maker cross stitch pattern (XSD)"
also_known_as: ["XSD"]
kinds: ["vector"]
extensions: ["xsd"]
mime_types: []
platforms: ["Windows"]
developers: ["HobbyWare"]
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
needs: ["date", "versions"]
---

# Pattern Maker cross stitch pattern (XSD)

The chart of Pattern Maker for Cross Stitch, a Windows program by HobbyWare. It holds the stitches, the threads with their signs, and many settings of the program, also those for saving the chart as machine embroidery. HobbyWare's site is gone. It has nothing to do with XML Schema, which also uses `.xsd`.

## How to recognise it

The bytes `10 05` at the start. TrID gives `10 05 80 03 B4 51`, from the few files it was trained on.

## Versions and variants

Only version 4 of the program is described; `10 05` is its mark. The program's own version is at offset 6. The list of files that [BuzzXplore](https://www.buzztools.com/buzzxplore.asp) opens also has a `.pat` of Pattern Maker, which isn't described anywhere that was found.

## What opens it

| Program | What it does |
|---|---|
| [Embroiderly](https://github.com/embroidery-space/embroiderly) (GPL-3.0) | reads version 4, and can save it as [OXS](../o/open-cross-stitch.md). Leaves out curves and special stitches |
| [Crosstela](https://crosstela.com/handbook/formats/) | reads |
| [BuzzXplore](https://www.buzztools.com/buzzxplore.asp) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [xsp-specs: `xsd.hexpat`](https://github.com/embroidery-space/xsp-specs/blob/8b347879a81b5c5f82661bc8db9165c6ba1640c3/pmaker/patterns/xsd.hexpat) (MIT), a pattern for the hex editor ImHex
- [Embroiderly: `xsd.rs`](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/crates/embroiderly-parsers/src/pmaker/xsd.rs), a reader

Both are by the same people, who worked it out from files. They call it "rather incomplete".

## Samples

- [Embroiderly: `testdata/patterns/pmaker`](https://github.com/embroidery-space/embroiderly/tree/b001b7c9b388c0c28fe2e9a67764649017a011bb/testdata/patterns/pmaker)
- [Embroiderly: demo patterns](https://github.com/embroidery-space/embroiderly/tree/b001b7c9b388c0c28fe2e9a67764649017a011bb/app/public/demo), one of them an XSD. Its designer keeps all rights

## Original software

- [HobbyWare's site in 2019](https://web.archive.org/web/20191127080612/http://hobbyware.com), at the Wayback Machine

## Related formats

- [Pattern Maker thread palette](pattern-maker-palette.md): the same records for threads, and the list of brands
- [Open Cross Stitch](../o/open-cross-stitch.md)

## Technical specification

Numbers have their low byte first. Texts have a fixed size and end with a zero.

### Start

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `10 05` |
| 2 | 4 | not known |
| 6 | 4 × 2 | version of the program. Its parts are in the order second, first, fourth, third |
| 14 | 727 | not known |
| 741 | 2 and 2 | width and height in squares |
| 745 | 4 | number of small stitches |
| 749 | 2 | number of lines and knots |
| 751 | 2 and 2 | stitches in an inch, across and down |

### Threads

First a 2-byte count, then a record of 123 bytes for each. Its fields are on the [palette page](pattern-maker-palette.md).

| Then | Size for each thread | Meaning |
|---|---|---|
| order | 2 | place in the list |
| notes | 9 texts, each with a 2-byte length | for each kind of stitch |
| strands | 8 × 2 | full, half, quarter, back, knot, petite, special, straight. 0 is the default |

After that come tables with 240 places each, used or not: the look of signs, back stitches, special and straight stitches, knots, beads and fonts, and the signs themselves. A sign has 12 bytes: one 2-byte character each for full, petite, half and quarter stitch, knot and bead; `FFFF` is none.

### Settings

View, print, grid, name and colour of the cloth, title, author, company, copyright, notes, a small library, and 512 bytes for export to machine embroidery. Their sizes are in the documents above. The two don't agree on the size of the kind of cloth, 31 or 41 bytes, nor on the order of two switches.

### Stitches

The squares are packed, and mixed with a key. Four 4-byte numbers come first, and then blocks with a 4-byte count and that many 4-byte words. Each word is combined by exclusive or with a key that changes from word to word and is made from the four numbers; [`xsd.rs`](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/crates/embroiderly-parsers/src/pmaker/xsd.rs) has the steps.

In the plain words, bit 30 marks a repeat: bits 16 to 29 are the count, and the next word is the square. Otherwise a word is one square. The squares run row by row from the top left.

| A square | Meaning |
|---|---|
| top byte 15 | empty |
| top byte 0 | full stitch. The next byte is the thread |
| else | the upper half without its top bit is a place in the list of small stitches |

A small stitch has 10 bytes. The first two are switches for the parts that are there, and then there is a thread for each of the six places.

| Byte | Bits |
|---|---|
| 0 | 1: half `\`, 2: half `/`, quarters 4: top left, 8: bottom left, 16: top right, 32: bottom right |
| 1 | petite 1: top left, 2: bottom left, 4: top right, 8: bottom right |
| 2 to 7 | threads: half `\`, half `/`, top left, bottom left, top right, bottom right |

### Lines, knots and beads

First come the models of special stitches, and then one list where a 2-byte number tells the kind: 1 knot, 2 back stitch, 3 curve, 4 special stitch, 5 straight stitch, 6 bead. Places are counted in half squares. A bead has an angle; 90 and 270 stand up.

## Open questions and notes

- Files of other versions aren't described, and 727 bytes near the start are unknown.
- The part for machine embroidery has a list of file types with numbers, among them `Compucon/Singer PSW (*.xxx)`, and `VIP` and `EMD`. So the program could save those.

## Sources

- Date: not found
- [xsp-specs: `xsd.hexpat`](https://github.com/embroidery-space/xsp-specs/blob/8b347879a81b5c5f82661bc8db9165c6ba1640c3/pmaker/patterns/xsd.hexpat)
- [Embroiderly: `xsd.rs`](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/crates/embroiderly-parsers/src/pmaker/xsd.rs)
- [TrID: file types by ending](https://mark0.net/soft-trid-deflist-x.html)
