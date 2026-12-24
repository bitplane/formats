---
id: designaknit-stitch-pattern
name: "DesignaKnit stitch pattern (STP, PAT)"
also_known_as: ["DAK pattern"]
kinds: ["raster"]
extensions: ["stp", "pat"]
mime_types: []
platforms: ["Windows"]
developers: ["Soft Byte Ltd"]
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
needs: ["date", "samples"]
---

# DesignaKnit stitch pattern (STP, PAT)

The stitch patterns of DesignaKnit, a program for designing hand and machine knitting. A pattern is a grid with one square for each stitch. PAT is the older file and holds only colours. STP also says what kind of stitch each square is, and its grids are scrambled.

## How to recognise it

| File | First three bytes |
|---|---|
| `.pat` | `D4C` or `D6C` |
| `.stp` | `D7c`, with a small c |

## Versions and variants

| Text | Extension | Holds |
|---|---|---|
| `D4C`, `D6C` | `.pat` | colours. Two ways to store the palette |
| `D7c` | `.stp` | colours and kinds of stitch, scrambled |

## What opens it

| Program | What it does |
|---|---|
| [DesignaKnit](https://softbyte.co.uk/) | its own files |
| [DAKimport](https://github.com/t0mpr1c3/DAKimport) (Python, MIT) | reads the colours of both |
| [AYAB](https://github.com/AllYarnsAreBeautiful/ayab-desktop) (free) | runs Brother knitting machines, and loads both |
| [D7CReader](https://github.com/gbl/D7CReader) (Java) | reads STP and makes a PNG. A way to explore the file, in its author's words |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [An answer on Reverse Engineering Stack Exchange](https://reverseengineering.stackexchange.com/questions/12235/) that explains STP
- [`DAKimport.py`](https://github.com/t0mpr1c3/DAKimport/blob/5dc9f5516ee7f9e2419d953d2376d2b928c59dec/DAKimport/DAKimport.py), both files
- [`D7CBlob.java`](https://github.com/gbl/D7CReader/blob/c1779a8ef7d19747c7826e3b85a52d918174e302/src/de/guntram/D7CBlob.java), STP

## Samples

None recorded yet.

## Original software

- [DesignaKnit 9 demo](https://softbyte.co.uk/dk9demo.htm), from its maker

## Related formats

- [Brother KH-930 pattern disk](../b/brother-kh930-pattern-disk.md): the patterns in the memory of a knitting machine
- [Innova](../i/innova-autopilot-pat.md), [PCStitch](../p/pcstitch-pattern.md), [Saurer SHC](../s/saurer-shc-embroidery.md) and [Jane Greenoff's program](../j/jane-greenoff-cross-stitch.md) have other `.pat` files, and so do [GIMP](../g/gimp-pattern.md) and [Paint Shop Pro](../p/paintshop-pro.md). The first three bytes tell them apart

## Technical specification

Numbers have their low byte first. In both files the rows go from the bottom of the piece to the top, as knitting does.

### Packed rows

Both files pack the squares of a row in the same way. A byte with its top bit set is a count, in the low 7 bits, and the next byte is the value to repeat. Any other byte is one square. Each row is filled up to the width before the next begins.

### Colour table

1775 bytes: 71 entries of 25.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | flags. 10 hexadecimal: in use. 50 perhaps marks the base colour |
| 1 | 1 | symbol, a letter |
| 3 | 1 | number |
| 6 | 3 | red, green, blue |
| 9 | varies | name: a length byte and the text |

### PAT

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `D4C` or `D6C` |
| 3 | 128 | older palette: one byte for each symbol from 0 to 127. FF means not used. The low 4 bits are a place in the list below |
| 105h | 3 each | colours of the older palette: blue, green, red |
| 13Ah | 2 | width |
| 13Ch | 2 | height |
| 165h | varies | the packed rows. A value is the symbol of a colour |

After the rows comes one byte, and then a list that DAKimport passes over. It ends with a byte FE. Each item before that has a length byte and as many bytes, then a length byte, as many bytes and two more.

Then comes the colour table. Its colours are found by their symbol. If the file ends before the table, or no colour in it is in use, the older palette holds.

### STP

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `D7c` |
| 3 | 2 | width |
| 5 | 2 | height |
| 20h, 35h, 39h, 3Dh, 3Fh | 1, 4, 4, 2, 2 | numbers that the scrambling uses |
| 41h, 60h | varies | two texts that the scrambling uses, each with a length byte |
| F8h | varies | blocks with the colours |
| next | varies | blocks with the stitches |
| next | 1775 | the colour table |
| next | 96 | stitch table: 48 pairs of bytes |

A block is the number of the row where it stops (2 bytes), its size (2 bytes), and packed rows. A set of blocks is over when that number is the height.

In the colour blocks, a value is a place in the colour table, from 0. In the stitch blocks, value n means pair n of the stitch table, from 1, and the first byte of the pair is the symbol of the stitch. No list of what the symbols mean was found.

### Scrambling

Only the data of the blocks is scrambled. Each byte is combined by exclusive or with a byte of a stream, and the stream starts afresh in each block. It is worked out from the numbers and texts in the table above, so the file holds all that is needed. The steps are in `__calc_key` of [`DAKimport.py`](https://github.com/t0mpr1c3/DAKimport/blob/5dc9f5516ee7f9e2419d953d2376d2b928c59dec/DAKimport/DAKimport.py) and in [`D7CBlob.java`](https://github.com/gbl/D7CReader/blob/c1779a8ef7d19747c7826e3b85a52d918174e302/src/de/guntram/D7CBlob.java). The two differ in small things:

| Step | DAKimport | D7CReader |
|---|---|---|
| test of the number at 35h | its low 16 bits | its low 12 bits |
| joined texts | cut off at set lengths | not cut |

Both make 21,000 bytes of the stream, which is then the largest block they can read.

## Open questions and notes

- DAKimport refuses a PAT over 500 by 800 squares and an STP over 500 by 3000. These may be limits of DesignaKnit or only of the tool.
- A PAT may have 6 bytes for each row after the colour table. What they mean isn't known.
- D7CReader's `D7C` and DAKimport's `D7c` are the same file. DAKimport checks for the small c.

## Sources

- Date: not found.
- [`DAKimport.py`](https://github.com/t0mpr1c3/DAKimport/blob/5dc9f5516ee7f9e2419d953d2376d2b928c59dec/DAKimport/DAKimport.py)
- [D7CReader: `D7CBlob.java`](https://github.com/gbl/D7CReader/blob/c1779a8ef7d19747c7826e3b85a52d918174e302/src/de/guntram/D7CBlob.java), [`D7CColor.java`](https://github.com/gbl/D7CReader/blob/c1779a8ef7d19747c7826e3b85a52d918174e302/src/de/guntram/D7CColor.java) and [README](https://github.com/gbl/D7CReader/blob/c1779a8ef7d19747c7826e3b85a52d918174e302/README.md)
- [Reverse Engineering Stack Exchange, question 12235](https://reverseengineering.stackexchange.com/questions/12235/)
- [AYAB](https://github.com/AllYarnsAreBeautiful/ayab-desktop)
- [Soft Byte Ltd](https://softbyte.co.uk/) (the maker)
