---
id: open-cross-stitch
name: "Open Cross Stitch pattern (OXS)"
also_known_as: ["OXS", "Open X-Stitch"]
kinds: ["vector"]
extensions: ["oxs"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Ursa Software"]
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
needs: ["date"]
---

# Open Cross Stitch pattern (OXS)

A cross stitch chart in XML by Ursa Software, the makers of MacStitch and WinStitch. It was made to be shared: many cross stitch programs write it or read it. It holds the size of the chart, the list of threads, full and part stitches, back stitches, knots and beads, and it can say which stitches are done.

## How to recognise it

An XML text whose root element is `chart`, with `format` and `properties` in it. TrID looks for `<?xml version="1.0" encoding="UTF-8"?><chart><format comments01="` at the start.

## Versions and variants

The files say `oxsversion="1.0"`. Programs add attributes and names of their own to it. They are marked below.

## What opens it

| Program | What it does |
|---|---|
| MacStitch, WinStitch and MiniStitch (Ursa Software) | read and write |
| [Embroiderly](https://github.com/embroidery-space/embroiderly) (GPL-3.0) | reads and writes |
| XSPro Platinum (DP Software) | writes |
| [FlossCross](https://flosscross.com/), on the web | reads and writes |
| [Crosstela](https://crosstela.com/handbook/formats/) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [xsp-specs: OXS](https://github.com/embroidery-space/xsp-specs/blob/8b347879a81b5c5f82661bc8db9165c6ba1640c3/ursa/oxs.md) (MIT) by the people of Embroiderly. It goes further than Ursa's own page, and says which program writes what
- Ursa Software's own page is at `www.ursasoftware.com/OXSFormat/`. It didn't answer when this was written
- [Embroiderly: `oxs.rs`](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/crates/embroiderly-parsers/src/oxs.rs), a reader and writer

## Samples

- [Embroiderly: demo patterns](https://github.com/embroidery-space/embroiderly/tree/b001b7c9b388c0c28fe2e9a67764649017a011bb/app/public/demo). Their designers keep all rights
- [Embroiderly: `testdata/patterns`](https://github.com/embroidery-space/embroiderly/tree/b001b7c9b388c0c28fe2e9a67764649017a011bb/testdata/patterns)

## Original software

- [MacStitch](https://sites.fastspring.com/ursasoftware/product/OSXVersion) and [WinStitch](https://sites.fastspring.com/ursasoftware/product/WinPrem) at the maker's shop

## Related formats

- [Cross Stitch Professional](../c/cross-stitch-professional.md), [Pattern Maker](../p/pattern-maker-xsd.md) and [PCStitch](../p/pcstitch-pattern.md): charts of other programs
- [Ursa thread palette](../u/ursa-thread-palette.md): lists of threads by the same maker
- [FlossCross FCJSON](../f/flosscross-fcjson.md)

## Technical specification

XML in UTF-8. Squares are counted from 0 at the top left.

| Kind of value | How it is written |
|---|---|
| colour | red, green and blue as 6 hexadecimal digits without `#`, or `nil` |
| CMYK colour | 8 digits |
| number | with a point. Some programs write a comma |
| true or false | in small letters. Some programs use capitals |

### Properties and threads

| Element | What is in it |
|---|---|
| `format` | comments only |
| `properties` | `oxsversion`, `software`, `software_version`, `chartwidth`, `chartheight`, `charttitle`, `author`, `copyright`, `instructions`, `stitchesperinch`, `stitchesperinch_y`, `palettecount` (the cloth isn't counted) |
| `palette` | one `palette_item` for each thread. Number 0 is the cloth |

| Attribute of `palette_item` | Meaning |
|---|---|
| `index` | the number that stitches use |
| `number` | brand and number, like `DMC 310`, with one space or four |
| `name`, `comments` | text |
| `color`, `printcolor`, `blendcolor` | colours |
| `strands`, `bsstrands` | how many strands, for crosses and for back stitch |
| `symbol` | the sign on the chart: a character, or its number |
| `bscolor` | colour of back stitch |
| `symbol_courier` | MiniStitch only |
| `fontname`, `symbolcolor`, `metalic`, `fluorescent`, `colorcmyk`, `bscolorcmyk`, `printcolorcmyk` | XSPro only. `metalic` is spelled this way |
| `kind`, and `blend` elements inside | Embroiderly only: the threads of a blend. WinStitch puts `[+]` in the number |

### Stitches

A stitch with thread 0 is empty. A stitch can lie outside the chart.

| Elements | Attributes |
|---|---|
| `fullstitches`: `stitch` | `x`, `y`, `palindex`, `marked` (done) |
| `partstitches`: `partstitch` | `x`, `y`, `palindex1`, `palindex2`, `direction` |
| `backstitches`: `backstitch` | `x1`, `y1`, `x2`, `y2`, `palindex`, `objecttype`, `sequence` (which lies on top) |
| `ornaments_inc_knots_and_beads`: `object` | `x1`, `y1`, `palindex`, `objecttype` |

A part stitch has one or two threads:

| Direction | First thread | Second thread |
|---|---|---|
| 1 | three quarters at the bottom left | three quarters at the top right |
| 2 | three quarters at the top left | three quarters at the bottom right |
| 3 | half stitch, `/` | |
| 4 | half stitch, `\` | |

Kinds of `backstitch`: `backstitch`, `daisy`, `bugle` (a long bead) and `straightstitch` (Embroiderly).

Kinds of `object`:

| Kind | What it is |
|---|---|
| `quarter` | a quarter stitch, or a petite one if XSPro's `petit` says so |
| `tent` | a tent stitch, with a `direction` (XSPro): 1 is `\`, 2 is `/` |
| `horizontalhalf`, `verticalhalf`, `fullcross` | crosses of other sizes |
| `3x2`, `2x3`, `3x3`, `4x4`, `4x2` and wider | crosses over that many squares |
| `topleftlongtriangle` and seven like it | triangles: a corner, then `long` or `wide` |
| `knot` | French knot |
| `bead`, `bead1mm` to `bead12mm` | round bead. Without a number it is 2 mm |

## Open questions and notes

- Some files write colours as green, blue, red. [PinCushion's notes](https://github.com/ianfhunter/pincushion/blob/41be030e80487beef8272f1f66dc15632e943485/docs/ECOSYSTEM.md) say this, without naming the program.
- Of the open formats for cross stitch this is the one with the widest use. It has no place for machine embroidery.

## Sources

- Date: not found
- [xsp-specs: OXS](https://github.com/embroidery-space/xsp-specs/blob/8b347879a81b5c5f82661bc8db9165c6ba1640c3/ursa/oxs.md)
- [Embroiderly: `oxs.rs`](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/crates/embroiderly-parsers/src/oxs.rs)
- [TrID: file types by ending](https://mark0.net/soft-trid-deflist-o.html)
- [Crosstela: files it opens](https://crosstela.com/handbook/formats/)
