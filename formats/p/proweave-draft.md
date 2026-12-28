---
id: proweave-draft
name: "ProWeave draft (WRK)"
also_known_as: []
kinds: ["vector"]
extensions: ["wrk"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "macOS"]
developers: ["Xpertware Consulting"]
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

# ProWeave draft (WRK)

A weaving file of the program ProWeave. Unlike other weaving files it can hold several drafts, which share one palette and a list of small grids: threadings, tie-ups, treadlings and rows of colours.

## How to recognise it

The text `PROWIN` and a zero byte at the start.

## Versions and variants

The byte after the text is the version. Only version 2, of ProWeave 4.5, is described.

## What opens it

| Program | What it does |
|---|---|
| [ProWeave](https://www.proweave.com/) | its own file |
| [dtx_to_wif](https://github.com/r-owen/dtx_to_wif) (Python, MIT) | reads it and writes a [WIF](../w/weaving-information-file.md) for each draft |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [dtx_to_wif: `wrk_reader.py`](https://github.com/r-owen/dtx_to_wif/blob/4fd2a45e9eecfe75a7caa7a00b4ff8ce40ae8c74/src/dtx_to_wif/wrk_reader.py). ProWeave gave its author the layout. He calls it vague in places, and his reader less tested than the others

## Samples

- [dtx_to_wif, `basic_wrk`](https://github.com/r-owen/dtx_to_wif/tree/4fd2a45e9eecfe75a7caa7a00b4ff8ce40ae8c74/src/test_data/basic_wrk) has 4

## Original software

- [ProWeave trial](https://www.proweave.com/download), from its maker, who asks for a name and an e-mail address

## Related formats

- [WIF](../w/weaving-information-file.md), the shared file of weaving programs
- [Fiberworks DTX](../f/fiberworks-dtx.md), [WeavePoint WPO](../w/weavepoint-draft.md) and [TempoWeave TWA](../t/tempoweave-draft.md) are drafts of other programs

## Technical specification

Numbers have their low byte first. The file is read from start to end; nothing in it gives the place of a part.

| Size | Meaning |
|---|---|
| 7 | `PROWIN` and a zero |
| 1 | version, 2 |
| 1 | type of file, 1 |
| 7 | state of the screen: scale across and down (2 bytes each), current colour (1), code of the grid (2) |
| 2 | number of colours |
| 4 each | the palette: red, green, blue, 0 |
| varies | a packed grid, the "canvas". dtx_to_wif passes over it |
| 2 | number of design items |
| varies | the design items |
| 2 | number of drafts |
| varies | the drafts |

### Packed grid

| Size | Meaning |
|---|---|
| 2 | width |
| 2 | height |
| 4 | number of colours, 16 or 256 |
| 2 | bytes in a row |
| varies | the rows, one byte for each square, packed much as in [PCX](../p/pcx.md) |

A byte with its top two bits set is a count in the low 6 bits, and the next byte is the value to repeat. If the count is 0, the next byte is itself a count, of zeros. Any other byte stands for itself.

### Design item

Width and height, 2 bytes each. If one of them is 0, the item is empty and ends right there. Then a word of 2 bytes whose lowest bit says that there are notes, and whose other bits are a scale; another scale of 2 bytes; four numbers of 2 bytes for a frame; the notes, if any; and a packed grid.

What the grid means depends on how a draft uses it:

| Use | Across | Down |
|---|---|---|
| threading | warp threads | shafts |
| tie-up | treadles | shafts |
| treadling | treadles | weft threads, the last one first |
| warp colours | warp threads | one row |
| weft colours | one column | weft threads |

In the first three, any value but 0 is a mark. In the last two, the value is a place in the palette, from 0.

### Draft

| Size | Meaning |
|---|---|
| 6 | two scales and the frame, 2 bytes each |
| 2 | flags. 4: there are notes. 40 hexadecimal: this is a lift plan |
| varies | notes, if any |
| 10 | the places, in the list of design items, of the threading, tie-up, treadling, warp colours and weft colours, 2 bytes each |
| 12 | scale and frame of the picture of the cloth |

Notes are a length of 4 bytes and a text that ends with a zero, which the length counts.

The flag for a lift plan can't be trusted, by dtx_to_wif's author. He takes a draft as a lift plan if each treadle is tied to the shaft of the same number and no other.

How to draw the cloth from this is told on the [WIF page](../w/weaving-information-file.md).

## Open questions and notes

- The format has no place for the thickness or spacing of threads, or for shafts that go down.

## Sources

- Date: not found.
- [dtx_to_wif: `wrk_reader.py`](https://github.com/r-owen/dtx_to_wif/blob/4fd2a45e9eecfe75a7caa7a00b4ff8ce40ae8c74/src/dtx_to_wif/wrk_reader.py)
- [dtx_to_wif: documentation](https://github.com/r-owen/dtx_to_wif/blob/4fd2a45e9eecfe75a7caa7a00b4ff8ce40ae8c74/docs/index.md)
- [ProWeave](https://www.proweave.com/) (the maker, Xpertware Consulting)
