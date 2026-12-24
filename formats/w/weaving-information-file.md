---
id: weaving-information-file
name: "Weaving Information File (WIF)"
also_known_as: ["WIF", "WIFW", "WIF 2"]
kinds: ["vector"]
extensions: ["wif", "wifw", "wif2"]
mime_types: []
platforms: []
developers: []
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: ["fmt/2072"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Weaving Information File (WIF)

A weaving draft: the threads, their colours, and the way the shafts of the loom are lifted to make the cloth. Makers of weaving programs wrote it together so that weavers could pass drafts from one program to another. It is a text file in the style of a Windows INI file. The picture of the cloth isn't in the file; a program works it out.

## How to recognise it

A text file with a section `[WIF]` that holds `Version`, `Date`, `Developers` and `Source Program`, and a section `[CONTENTS]`. The sections may be in any order, and dtx_to_wif skips any text before `[WIF]`.

PRONOM's signature wants `[WIF]`, a line end of CR LF and `Version=1.1` at the very start. The 1997 text allows files that this would miss.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | 3 March 1996 | first version, by people behind Patternland Weave Simulator, Fiberworks PCW and Swiftweave | [1997 text](http://www.tantradharma.com/maplehill/wif/wif1-1.txt) |
| 1.1 | 20 April 1997 | more programs took part. Drops the sections for design, translations and mixed colours. Adds private sections, symbols by number, and rules for lines left out | [1997 text](http://www.tantradharma.com/maplehill/wif/wif1-1.txt), [new edition](https://github.com/WIF-Format/WIFStandard/blob/72580a5bb61d8c286241d2171a99598cd40d4f56/v1.1/wif-format_v1_1.md) |
| 1.2 | draft | still an INI text. Adds yarns, repeats, the kind of loom and weave, and UTF-8 | [proposal](https://developer.wif-format.org/v1.2/proposal.html) |
| 2, `.wif2` | draft | a JSON text and a new layout, see below | [guide](https://developer.wif-format.org/v2/wif-format_v2_guide.html) |

The two drafts are proposals. The group behind them says nothing is decided and no program should use them yet.

`.wifw` is a plain WIF with another ending, which the program WeaveIt can use. dtx_to_wif reads it as WIF.

## What opens it

| Program | What it does |
|---|---|
| [dtx_to_wif](https://github.com/r-owen/dtx_to_wif) (Python, MIT) | reads and writes WIF; reads [DTX](../f/fiberworks-dtx.md), [TWA](../t/tempoweave-draft.md), [WPO](../w/weavepoint-draft.md) and [WRK](../p/proweave-draft.md) drafts |
| [PyWeaving](https://github.com/storborg/pyweaving) (Python) | reads and writes. No spacing or thickness, and it refuses a file with both a lift plan and a treadling |
| [DrawBoy](https://github.com/MtnViewJohn/DrawBoy) (C++, BSD-2-Clause) | reads it and drives a loom |
| [WeaveIt](https://www.weaveit.com/products.aspx) | its page says it supports WIF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [WIF 1.1, the text of 1997](http://www.tantradharma.com/maplehill/wif/wif1-1.txt)
- [WIF 1.1, new edition](https://github.com/WIF-Format/WIFStandard/blob/72580a5bb61d8c286241d2171a99598cd40d4f56/v1.1/wif-format_v1_1.md) and [guide](https://github.com/WIF-Format/WIFStandard/blob/72580a5bb61d8c286241d2171a99598cd40d4f56/v1.1/wif-format_v1_1_guide.md) (CC BY 4.0), also at [developer.wif-format.org](https://developer.wif-format.org)
- [dtx_to_wif: `wif_reader.py`](https://github.com/r-owen/dtx_to_wif/blob/4fd2a45e9eecfe75a7caa7a00b4ff8ce40ae8c74/src/dtx_to_wif/wif_reader.py)

## Samples

- [One draft](https://github.com/WIF-Format/WIFStandard/blob/72580a5bb61d8c286241d2171a99598cd40d4f56/v1.1/twill-color-and-weave.wif) from the WIF group
- [dtx_to_wif](https://github.com/r-owen/dtx_to_wif/tree/4fd2a45e9eecfe75a7caa7a00b4ff8ce40ae8c74) has about 50 in its tests, some of them broken on purpose

## Original software

None recorded yet.

## Related formats

- [Fiberworks DTX](../f/fiberworks-dtx.md), [WeavePoint WPO](../w/weavepoint-draft.md) and [ProWeave WRK](../p/proweave-draft.md) are drafts of other weaving programs.
- [TempoWeave's TWA](../t/tempoweave-draft.md) is a ZIP file with a WIF inside.
- [JC5](../j/jacquard-card-jc5.md) is for jacquard looms, which have no shafts.

## Technical specification

This is version 1.1.

Section names stand in square brackets, and the lines under them are `Key=Value`. Capitals don't matter, and neither does the order. A `;` starts a comment at the start of a line, or after a number or a yes/no value. The 1997 text asks for ASCII; the new edition says to write UTF-8 and to try ISO-8859-1 if a file isn't valid UTF-8. Yes and no are `true`, `on`, `yes`, `1` and `false`, `off`, `no`, `0`. Threads, shafts, treadles and colours count from 1.

| Section | Holds |
|---|---|
| `[WIF]` | version, date, developers, source program. Required |
| `[CONTENTS]` | the name of every other section in the file, with a yes value. Required |
| `[TEXT]`, `[NOTES]` | title, author and address; numbered lines of notes |
| `[WEAVING]` | `Shafts`, `Treadles`, `Rising Shed` |
| `[WARP]`, `[WEFT]` | `Threads`, and what holds for any thread with no line of its own: `Color`, `Symbol`, `Spacing`, `Thickness`, `Units` |
| `[COLOR PALETTE]` | `Entries`, and `Range`, the lowest and highest value of a colour part |
| `[COLOR TABLE]` | number = red, green, blue |
| `[WARP COLORS]`, `[WEFT COLORS]` | thread = colour number |
| `[WARP SPACING]`, `[WARP THICKNESS]` and the same for the weft | thread = size, in the units given: `Inches`, `Centimeters` or `Decipoints` |
| `[THREADING]` | warp thread = shafts it passes through |
| `[TIEUP]` | treadle = shafts tied to it |
| `[TREADLING]` | weft thread = treadles pressed |
| `[LIFTPLAN]` | weft thread = shafts lifted |
| `[PRIVATE <source> <name>]` | data of one program |

There are also sections for symbols and for the zoom of spacing and thickness on the screen. A shaft or treadle of 0 means none.

To draw the cloth, take each place where a warp thread crosses a weft thread. Find the shafts lifted for that weft thread, from the tie-up and treadling or from the lift plan. If the warp thread is on one of them, its colour shows, and if not, the colour of the weft. If `Rising Shed` is no, the shafts go down, and it is the other way round. If a file has both ways of lifting, the new edition says to use the tie-up and treadling.

### The draft of WIF 2

One JSON object. `wif` is 2. `loom` has the type, shafts, treadles and shed; `palette` and `yarns` describe the colours and yarns; `warp` and `weft` have a density, a unit and a `sequence`. The parts of a sequence are groups of threads with a yarn, a count and the shafts or treadles, or a block to repeat. `tieup` is a list of lists of shafts. There is a [JSON schema](https://developer.wif-format.org/v2/wif2.schema.json).

## Open questions and notes

- If `Rising Shed` is missing, the 1997 text makes it no, by its rule for all yes/no values. The new edition says to take it as yes. PyWeaving takes it as no.
- Programs disagree about `Units=Decipoints`: some read the numbers as inches, others as 720 to the inch. The new edition says to write inches or centimetres instead.
- Some old files put red, green and blue after the colour number in `[WARP COLORS]`. The new edition says to ignore them.

## Sources

- Date: <http://www.tantradharma.com/maplehill/wif/wif1-1.txt> (version 1.0 of 3 March 1996)
- [WIF 1.1, new edition](https://github.com/WIF-Format/WIFStandard/blob/72580a5bb61d8c286241d2171a99598cd40d4f56/v1.1/wif-format_v1_1.md)
- [PRONOM: fmt/2072](https://www.nationalarchives.gov.uk/PRONOM/fmt/2072)
- [dtx_to_wif: documentation](https://github.com/r-owen/dtx_to_wif/blob/4fd2a45e9eecfe75a7caa7a00b4ff8ce40ae8c74/docs/index.md)
- [PyWeaving: `wif` module](https://pyweaving.readthedocs.io/en/stable/_modules/pyweaving/wif.html)
