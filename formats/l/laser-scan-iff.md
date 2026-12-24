---
id: laser-scan-iff
name: "Laser-Scan IFF"
also_known_as: ["Internal Feature Format", "LSLIFF", "IFF text"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["iff", "prim"]
mime_types: []
platforms: ["VAX/VMS"]
developers: ["Laser-Scan"]
first_released: "~1980"
date_basis: "sourced: dates in the source code of the library"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["second reader"]
---

# Laser-Scan IFF

Maps made of features with a code, coordinates and texts, from the British company Laser-Scan of Cambridge. IFF stands for Internal Feature Format. It was the working format of LAMPS, a system for making maps on VAX computers. There is a binary form and a text form for exchange. It has nothing to do with the IFF files of the Amiga.

## How to recognise it

- **Binary:** the first two bytes are 36 39 (hex): the word 3936h, low byte first, which spells `IFF` in the RADIX-50 code of DEC. At byte 514 the first entry, `RA`, normally begins with the bytes 09 47.
- **Text:** every entry begins on a new line with a mark of two capital letters. The first is `RA`, the last is `EJ`.

An Amiga file with the same ending begins with `FORM`.

## Versions and variants

- **Old and new type.** Files made from January 1987 on can hold the entries `HI`, `TS`, `ZS` and the longer form of `MD`.
- **Output level 0 and 1.** At level 0 coordinates stand in `ST` and `ZS`, at level 1 in `CB`, which came in 1988. One file never has both.
- **Text form.** The program ITOTEXT turned a binary file into text and IFROMTEXT turned it back. New Zealand's land information office LINZ gave out its topographic maps in this form.

- **Plot file.** For printing, the program FPPPRIM turned a map and its [table of symbols](../l/laser-scan-frt.md) into an IFF file with the ending `.PRIM`, which has only straight lines and solid areas. PRIM2RASTER made pixels of it. Its `MH` entry begins with `PRIM` and a version number.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/iff/iff.htm) | commercial, reads and writes |
| [PCI Geomatica / Catalyst](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N233.html) | commercial, reads and writes the text form |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IFF User Guide](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/MAPPING/GUIDE/IFF_USER_GUIDE/IFF_USER_GUIDE.MEM), the maker's description of every entry
- [IFFLIB reference](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/MAPPING/REFERENCE/IFFLIB.RNO), the manual of the library for programmers
- The maker's library itself: [IFFDCL.MAR](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/IFFLIB/SRC/IFFDCL.MAR) (start of the file), [IFFFT.MAR](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/IFFLIB/SRC/IFFFT.MAR), [IFFPVT.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/IFFLIB/SRC/IFFPVT.SRC) (head of an entry), [IFFPUB.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/IFFLIB/SRC/IFFPUB.SRC) (entries), [IFFCB.CMN](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/IFFLIB/SRC/IFFCB.CMN) (coordinate block), [IFFPAR.PAR](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/IFFLIB/SRC/IFFPAR.PAR) (junctions)
- [IFFPRIM](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/PLOTTING/GUIDE/IFFPRIM.RNO), the maker's description of the plot file
- [LSLIFF data format and sample](https://docs.topo.linz.govt.nz/data-dictionary/document/lsliff-data-format.pdf), LINZ, one page about the text form with a complete small file
- [Feature representation](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/iff/Feature_Representation.htm), what FME takes from each entry
- [LaserScan IFF text](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N233.html), the same for PCI's reader

## Samples

- [TVES_ACCEPT_OVERLAY.IFF](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/TVES/ACCEPT/TVES_ACCEPT_OVERLAY.IFF), a binary file among the test files of LAMPS. Not opened for this page.
- The page by LINZ prints a small file in text form.

## Original software

LAMPS (Laser-Scan Automated Map Production System) for VAX/VMS. Its successor company 1Spatial [released the source code](https://github.com/1SpatialGroupLtd/VMSLAMPS) in 2024 to keep it for posterity.

## Related formats

- [IFF ILBM](../i/ilbm.md) is the picture format of the Amiga with the same ending.
- [Laser-Scan FRT](../l/laser-scan-frt.md) is the table that tells how each feature code is drawn.
- [Laser-Scan DTI](../l/laser-scan-dti.md) is the same maker's format for grids of heights and pictures.

## Technical specification

From the maker's user guide and library. A word has 16 bits, a long 32. Numbers are stored as the VAX has them in memory, whole numbers with the low byte first. The library is written in VAX Fortran and declares coordinates as REAL*4, so they are most likely VAX floating point numbers and not IEEE ones. No file was looked at to confirm this.

**File.** Blocks of 512 bytes. The first block holds management data:

| Byte | Size | Field |
|---|---|---|
| 0 | word | 3936h |
| 2 | word | default file ending |
| 4 | word | highest internal feature number used |
| 6 | long | position of the end of the data |
| 10 | 28 bytes | state of the program: positions for reading, writing, current entry, marked entry and start of the feature, and the head of the current entry |
| 38 | 28 bytes | place and size of the table for junctions |
| 66 | word | mark `HIS`, for the history |
| 68 | byte | flags: 1 the file has a history, 2 it was closed properly, bits 2 and 3 the output level |
| 70 | 32 bytes | times |
| 102 | 80 bytes | record of the last program run, as in `HI` |

The data begin in block 2. Positions count words from the start of this block. Word 0 is not used, so the first entry is at position 1.

**Entry.** The first word has the length in its low byte and the code in its high byte. The length counts words and includes the head. If it is 0, the length stands in the next word and includes both. So 4709h is an `RA` entry of 9 words, and 4D00h 0160h is an `MH` entry of 352 words.

| Code (hex) | Mark | Data |
|---|---|---|
| 47 | `RA` | range: lowest and highest X, lowest and highest Y, 4 reals. First entry |
| 4E | `HI` | history: a word with the number of records, then 100 records of 80 characters |
| 4C | `SH` | table of the sectors for junctions |
| 40 | `NS` | new section, with a title of up to 255 characters |
| 4D | `MH` | map header, laid out as the customer wanted |
| 4A | `MD` | map descriptor, see below |
| 41 | `CC` | 20 reals: coefficients to correct the map, 10 for X and 10 for Y |
| 42 | `CP` | 16 reals: 4 corners, each X and Y before and after |
| 49 | `NO` | new layer: number, status 0, and perhaps a long with the position of its end |
| 20 | `NF` | new feature: serial number, internal number |
| 21 | `FS` | 4 words: feature code, status, process code, a number for the user |
| 26 | `AC` | ancillary code: kind (word), value (long or real) and perhaps a text |
| 22 | `TH` | word: line thickness, or height of a text or symbol |
| 27 | `TS` | 4 words, the first with the code of one part of a text |
| 00-07 | `ST` | points with X and Y, reals |
| 10-17 | `ZS` | points with X, Y and Z, reals |
| 28 | `CB` | coordinate block, see below |
| 25 | `RO` | rotation in radians, anticlockwise |
| 23 | `TX` | text of up to 255 characters |
| 24 | `JP` | pointer to a junction: position of the `JB` entry (long), place in it (word) |
| 4B | `JB` | junction block |
| FF | `EF` | end of the feature |
| FE | `EO` | end of the layer |
| FC | `EM` | end of the map |
| FD | `EJ` | end of the file |
| 80 | `VO` | void: space of deleted entries |

`TC` (43), `CH` (44), `SS` (45), `SL` (46) and `CS` (48) are obsolete.

**Points.** The three low bits of the code of `ST` and `ZS` are flags. With 1 the pen is down on the way to the first point, so the entry goes on from the one before. An entry holds at most 200 points. The number of points follows from the length.

**Coordinate block.** Four bytes: flags as in `ST`, kind of curve, number of fixed attributes, number of columns. Then a word for each column with its code (91 is X, 92 is Y, 93 is Z). Then the fixed attributes, each a word with the code and a long or real with the value. Then the rows, with a long or real for each column. The value 80000000h means "absent".

**Feature status** (second word of `FS`), as bits: 1 closed, 2 line, 4 reversed, 8 in two parts, 16 only for masking, 32 squared, 64 inverse, 32768 don't mask.

**Process code.** Its two highest bits tell what the feature is: 0 for a line, area, circle or string of symbols, 1 for a symbol, 2 for a text. In texts, bits 0 to 3 give the corner or edge at which the text is placed.

**Map descriptor.** 200 words:

| Word | Size | Field |
|---|---|---|
| 1 | word | 2, or -1 if not set |
| 3 | 2 reals of 8 bytes | offset of the origin, to be added to all coordinates |
| 11 | real of 8 bytes | scale |
| 15 | long | map projection |
| 17 | long | unit |
| 19 | long | shape of the earth |
| 21 | 17 reals of 8 bytes | own shape of the earth (2) and values for the projection (15) |
| 89 | long | X and Y are exchanged |

An older kind has 0 or 1 in the first word.

**Text form.** The same marks and values in decimal digits. `ST` is followed by the number of points and the pen flag, then a line for each point. A point with a name, from the page by LINZ:

```
NF     1 1
FS     85 0 16384 0
AC     1123 0 "Woodend"
ST     1 0
2482295.100000 5765386.400000
RO     0.000000
EF
```

**Plot file.** Every feature has a `TH` entry with the thickness of its line in thousandths of a millimetre; 0 is the thinnest line. The first word of `FS` is 100 for a solid area. For a line it is ten times the kind of corner (0 pointed, 1 round, 2 cut off) plus the kind of end (0 straight, 1 round, 2 longer by half the thickness). The third word of `FS` is the number of the colour.

## Open questions and notes

- FME says "the last two bits" of the process code tell the kind of feature. The guide says the top two bits, and the 16384 in the example fits that.
- The numbers for map projections, units and shapes of the earth, and the kinds of `AC`, are listed in the user guide.
- The layout of the binary form comes only from the maker. No independent reader with open source was found.

## Sources

- Date: [IFFFT.MAR](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/IFFLIB/SRC/IFFFT.MAR), "Created PGH Aug-1980", and [IFFPAR.PAR](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/IFFLIB/SRC/IFFPAR.PAR), created in February 1980
- [IFF User Guide](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/MAPPING/GUIDE/IFF_USER_GUIDE/IFF_USER_GUIDE.MEM)
- [IFFLIB reference](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/MAPPING/REFERENCE/IFFLIB.RNO)
- [IFFDCL.MAR](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/IFFLIB/SRC/IFFDCL.MAR)
- [IFFPVT.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/IFFLIB/SRC/IFFPVT.SRC)
- [IFFPUB.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/IFFLIB/SRC/IFFPUB.SRC)
- [IFFCB.CMN](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/MAPPING/IFFLIB/SRC/IFFCB.CMN)
- [IFFPRIM](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/PLOTTING/GUIDE/IFFPRIM.RNO)
- [LSLIFF data format and sample](https://docs.topo.linz.govt.nz/data-dictionary/document/lsliff-data-format.pdf)
- [Feature representation](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/iff/Feature_Representation.htm)
- [LaserScan IFF text](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N233.html)
