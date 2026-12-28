---
id: intergraph-sif
name: "Intergraph SIF"
also_known_as: ["Standard Interchange Format", "ISIF", "Intergraph Standard Interchange Format"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["sif"]
mime_types: []
platforms: ["VMS"]
developers: ["Intergraph"]
first_released: "1979"
date_basis: "sourced: a report for the US Army of November 1984"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["documentation", "specification"]
---

# Intergraph SIF

Text format for drawings, made by Intergraph to exchange data between its drawing system and others. It is a list of short commands: choose a layer, a colour, a line style, then draw a line, an arc or a text. Mapping offices used it a lot.

## How to recognise it

Text without a signature. Each command starts with three capital letters and a slash, such as `LAC/LS=0` or `LST/OP`. The first command is normally `DID/`. Lines that go on from the line before start with four blanks.

## Versions and variants

- **2D and 3D.** `MO=2` or `MO=3` in the first command tells which. With 3 every point has three numbers.
- **Scitex form.** The mapping systems of Scitex used a smaller set of commands. Texts are placed by three corners instead of an angle, and symbols by four factors.

This page describes version 8.8.2.

## What opens it

| Program | What it does |
|---|---|
| [SIF2IFF](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/SIF_SIF2IFF.RNO) (VAX/VMS, by Laser-Scan) | Turned a file into a [Laser-Scan IFF](../l/laser-scan-iff.md) map. IFF2SIF went the other way. |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SIF format description](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/SIF_FORMAT.RNO), Laser-Scan, after Intergraph's manual DIXD4110
- The converter that writes the format, among others [SIFDID.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/IFF2SIF/SRC/SIFDID.SRC) (first command), [SIFLST.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/IFF2SIF/SRC/SIFLST.SRC) (lines), [SIFCIR.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/IFF2SIF/SRC/SIFCIR.SRC) (circles), [SIFARC.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/IFF2SIF/SRC/SIFARC.SRC) (arcs), [SIFTXT.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/IFF2SIF/SRC/SIFTXT.SRC) (texts), [SIFSYM.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/IFF2SIF/SRC/SIFSYM.SRC) (symbols)
- [Graphics Translators for Computer-Aided Drafting and Design](https://archive.org/details/DTIC_ADA148892), a report for the US Army, November 1984: pages 11 and 12 tell where the format comes from and what kinds of command it has
- [GRASS-Intergraph Data Conversion Guide](https://archive.org/details/DTIC_ADA251458), a report for the US Army of 1992, which calls the format ISIF and names a program that turns DLG maps into it
- [Software Conversion of SLF to SIF](https://archive.org/details/DTIC_ADA161086), July 1985: programs for the US Army on VAX/VMS that turn map data in the format SLF into SIF and back

## Samples

- [NORWICH.SIF](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/IFF2SIF/DATA/NORWICH.SIF) and [NORWICH.SCI](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/IFF2SIF/DATA/NORWICH.SCI) (Scitex form), test files of the converter. Not opened for this page.

## Original software

Intergraph's drawing systems. Two pairs of programs moved the files to and from Intergraph's own drawings: Translator-In and Translator-Out (TRI, TRO), and Binary Tape Input and Output (BTI, BTO). The LAMPS system of Laser-Scan could read and write the format. In 1984 most makers of drawing systems for architects and engineers offered a translator for it.

## Related formats

- [DGN (MicroStation / Intergraph)](../d/dgn-microstation-intergraph.md) is the binary drawing format of Intergraph.
- [Scitex LW (Linework)](../s/scitex-lw.md) is a raster format of Scitex, which used SIF for maps.

## Technical specification

ASCII lines of 40 to 80 characters, normally 72, filled up with blanks. A longer command goes on in the next line, which then begins with four blanks. On tape the lines stand in blocks of 1024 characters. A command has the form `XXX/KEY=value,KEY=value,…`. Coordinates are whole numbers without sign, up to 32 bits, in the smallest unit of the drawing.

| Command | Meaning |
|---|---|
| `DID/` | head of the drawing: `NA=` name, `DA=` date, `MO=` 2 or 3, `RA=` range of the coordinates (see below), then a text of up to 76 characters. In the Scitex form also `DU=1,1,n,M,MM`, in which `n` is the number of units in a millimetre |
| `OVR/n` | layer, 1 to 63 |
| `LAC/LS=,LT=,LC=` | line style 0 to 7, line weight 0 to 31, colour 0 to 255 |
| `ACZ/LO=,HI=` | height for what follows, the same number twice. `ACZ/` alone ends it. Not used with `MO=3` |
| `FNT/n` | font, 0 to 126 |
| `TLC/CO=,JU=` | number of characters in the line of text, 1 to 255; which point of the text is given, 1 to 9: top, middle and bottom at the left (1 to 3), in the middle (4 to 6), at the right (7 to 9) |
| `LST/OP` … | open line through the points that follow, at most 101. `SO` a closed area, `HO` a hole |
| `BST/OP` … `EST/` | start and end of a longer line made of several `LST/OP` and `CUR` commands. The last point of one is the first point of the next. `SO` and `HO` as above |
| `CIR/` | circle: centre and points on it |
| `ARC/CC,CE=,P1=,P2=` | arc anticlockwise around `CE` from `P1` to `P2`. `CL` is clockwise |
| `ARC/P1=,P2=,P3=` | arc through three points |
| `TX3/OR=,AN=,TH=,TW=` | place, angle in degrees, height and width of the text that follows |
| `TXT/` | the text. In 3D it has place, size and a matrix of nine numbers itself |
| `MTX/AN=,XS=,YS=` | angle in degrees and scale of the symbol that follows. `MX` and `MY` mirror it |
| `SYM/OR=…,NAME` | symbol from a library |
| `CUR/` | curve |
| `IDE/`, `ASV/` | link to a database and values in it |

**In the Scitex form** there is no `MTX`, `TX3`, `IDE`, `ASV` and no colour. `TXT/TL=,BL=,BR=` gives the top left, bottom left and bottom right corner of the text. `SYM` has `MA=` with four factors.

## Open questions and notes

- The description gives the four numbers of `RA=` as lowest X, highest X, lowest Y, highest Y. The converter writes lowest X, lowest Y, highest X, highest Y.
- For the texts of the Scitex form, the description has the corners in the order `BL`, `BR`, `TL` and a matrix after them. The converter writes `TL`, `BL`, `BR` and no matrix.
- For `MTX`, one part of the description has `XS=` and `YS=`, as the converter writes it. Another has `XS=` with both factors.
- For circles, the list in Laser-Scan's description gives the centre as `CE=`, its detailed part as `OR=`. The converter writes `CE=`, followed by the key `P1=` twice.
- SIF2IFF also knows the commands `PTN`, `TPC`, `PAR`, `PLN`, `CLP` and `PA3`.
- [Andor SIF](../a/andor-sif.md) and [NXEngine sprite information (SIF)](../n/nxengine-sif.md) have the same ending and nothing to do with it.
- Still to find: Intergraph's own manuals. The US Army's report names two: SIF Users Guide (DIXD0500, 15 November 1980) and SIF Command Language Implementation (DIXD1300, 30 May 1982). Laser-Scan used a third, DIXD4110
- Still to find: the binary form, if there was one

## Sources

- [SIF format description](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/SIF_FORMAT.RNO)
- [SIFDID.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/IFF2SIF/SRC/SIFDID.SRC)
- [SIFLST.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/IFF2SIF/SRC/SIFLST.SRC)
- [SIFCIR.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/IFF2SIF/SRC/SIFCIR.SRC)
- [SIFARC.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/IFF2SIF/SRC/SIFARC.SRC)
- [SIFTXT.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/IFF2SIF/SRC/SIFTXT.SRC)
- [SIFSYM.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/IFF2SIF/SRC/SIFSYM.SRC)
- Date: [Graphics Translators for Computer-Aided Drafting and Design](https://archive.org/details/DTIC_ADA148892)
- [Software Conversion of SLF to SIF](https://archive.org/details/DTIC_ADA161086)
- [GRASS-Intergraph Data Conversion Guide](https://archive.org/details/DTIC_ADA251458)
