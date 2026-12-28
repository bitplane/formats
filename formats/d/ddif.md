---
id: ddif
name: "DDIF"
also_known_as: []
kinds: ["vector"]
extensions: ["ddif"]
mime_types: []
platforms: ["VMS", "Ultrix"]
developers: ["Digital Equipment Corporation"]
first_released: "~1986"
date_basis: "sourced"
registry_ids:
  just_solve: "DDIF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["software that opens it"]
---

# DDIF

DDIF (Digital Document Interchange Format) is a compound document format by Digital Equipment Corporation, part of its Compound Document Architecture (CDA). It can hold text, drawings and pictures, and was meant as a middle format between word processors. It is written in DDIS, a form of ASN.1.

## How to recognise it

Files begin with `ff ff 7f`. That is the outermost tag of the document, "private 16383" in the notation of DDIS. In the samples below `80` follows, which means that the length is not given, then `a0 80 80 01 01 81 01` and the smaller version number.

The short name of the program that wrote the file follows soon after, for example `IMG$` in the samples, and then its full name, such as `VAX Image Services V1.0-A1`.

The usual extension on VMS is `.DDIF`. The sister format for tables, DTIF, begins with the tag "private 16382" and ends in `.DTIF`.

## Versions and variants

Each file holds a larger and a smaller version number.

| Version | What is known |
|---|---|
| 1.0 | the samples below, made in 1988 and 1989 |
| 1.1 | DEC's own library code writes of a mistake here: the direction of text was stored with the wrong values for a time |
| 1.2 | from March 1990; the direction is right |

## What opens it

| Program | What it does |
|---|---|
| DEC CDA converters (Ultrix, OSF/1, VMS) | original program: `cdoc` converts between DDIF and other document formats |
| Netpbm pnmtoddif | writes only: one uncompressed picture, 1-bit, 8-bit grey or 24-bit colour |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

DEC's manual of 1990 names these products as able to work with CDA files: DECwrite, DECpaint, DECchart, DECdecision, the CDA Viewer, CardFiler, PrintScreen, DECwindows Mail, DEC GKS, DEC PHIGS and DECimage Application Services. On VMS the commands were `CONVERT/DOCUMENT` and `VIEW`, on Ultrix `cdoc`, `vdoc` and `dxvdoc`.

No reader for current systems was found. The source of some of DEC's own readers can be seen in the Ultrix sources (see Original software). It is marked as the property of DEC.

## Documentation

- [CDA Reference Manual, volume 1](https://bitsavers.org/pdf/dec/vax/vms/layered_product/CDA/AA-PBD3A-TE_CDA_Reference_Manual_Volume_1_199006.pdf) and [volume 2](https://bitsavers.org/pdf/dec/vax/vms/layered_product/CDA/AA-PC02A-TE_CDA_Reference_Manual_Volume_2_199006.pdf), Digital, June 1990. Volume 1 explains every part of DDIF and DTIF. Appendix B of volume 2 has the whole syntax of DDIF in diagrams, with all the tags.
- [VMS 5.1 Compound Document Architecture Manual](https://archive.org/details/bitsavers_decvaxvmsvVMS5.1CompoundDocumentArchitectureManual_21733002), Digital, December 1988: the first form of that manual
- [ddif(5)](https://www.unix.com/man-page/ultrix/5/ddif), Ultrix manual page: overview only
- [cdoc(1)](https://typewritten.org/Manual/DEC/Ultrix/3.1D/mips/man1/cdoc.html), Ultrix manual page for the converter
- [Digital Technical Journal, volume 2 number 1](https://bitsavers.org/pdf/dec/dtj/dtj_v02-01_1990.pdf) (1990): issue on the Compound Document Architecture, with a paper on DDIF's design
- [pnmtoddif](https://netpbm.sourceforge.net/doc/pnmtoddif.html), Netpbm manual page

### More links

- [DDIF man page](http://www.itec.suny.edu/scsys/unix/doc/V4.0F/docs/html/MAN/MAN4/0013____.HTM)
- [Slides from DDIF presentations](http://www.textfiles.com/bitsavers/pdf/dec/vax/ddif/Digital_Document_Interchange_Format_Presentations_Jul86.pdf), July 1986

## Samples

- 30 small files in the [Ultrix 4.3 sources](https://archive.org/details/ultrix-4.3-src), 0.5 to 6 KB each. Six of them were looked at: they are pictures made with VAX Image Services in 1988 and 1989. [DECwindows](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2FDECwindows.ddif), [arch](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Farch.ddif), [bell](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fbell.ddif), [bunny](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fbunny.ddif), [calc](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fcalc.ddif), [cardfiler](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fcardfiler.ddif), [clock](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fclock.ddif), [clocktower](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fclocktower.ddif), [dog](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fdog.ddif), [eye](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Feye.ddif), [flamingo](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fflamingo.ddif), [galaxy](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fgalaxy.ddif), [globe](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fglobe.ddif), [inkwell](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Finkwell.ddif), [logo](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Flogo.ddif), [man](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fman.ddif), [maze](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fmaze.ddif), [mountains](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fmountains.ddif), [owl](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fowl.ddif), [puzzle](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fpuzzle.ddif), [sm_calc](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fsm_calc.ddif), [sm_cardfiler](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fsm_cardfiler.ddif), [sm_clock](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fsm_clock.ddif), [sm_icon](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fsm_icon.ddif), [sm_inkwell](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fsm_inkwell.ddif), [sm_puzzle](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fsm_puzzle.ddif), [swords](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fswords.ddif), [target](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Ftarget.ddif), [vase](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fvase.ddif), [woman](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fwoman.ddif)

## Original software

- Netpbm pnmtoddif, open source; writes pictures only; a third party's program
- [Ultrix 4.3 sources](https://archive.org/details/ultrix-4.3-src). In `Ultrix 4.3-X-src.tar` there are parts that read and write the format: [ddif_enc_dec.c](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Flib%2Fdwt%2Fddif_enc_dec.c), a small coder and decoder for text of 1989, and the picture and drawing parts of the Bookreader, such as [gegrfioddif.c](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2Fbookreader%2Fgegrfioddif.c).
- [VMS consolidated software, November 1989](https://archive.org/details/vms-condist-1989-11), CD-ROMs of DEC's own products. The list on the first disc has the CDA Converter Library for VMS 1.0 and DECdecision 1.0.
- [Ultrix 4.2 for RISC machines](https://archive.org/details/dec-ultrix-risc-4.2-os) and [Ultrix 4.4 for VAX](https://archive.org/details/dec-ultrix-vax-4.4-os), CD-ROMs of the system. That the viewer and `cdoc` are on them was not checked.
- None of them was opened for this page.

## Related formats

- [DTIF](../d/dtif.md): tables of the same architecture

## Technical specification

The whole syntax is in Appendix B of the CDA Reference Manual, volume 2. The file is a DDIS stream (tag, length, value, as in ASN.1). The outermost part has the tag "private 16383" and holds three others:

| Tag | Part | What is in it |
|---|---|---|
| 0 | descriptor | larger version, smaller version, short name of the product, full name of the product |
| 1 | header | private data, title, author, version, date, conformance tags, references to other files, languages, style guide |
| 2 | content | a row of pieces, each with an "application" tag |

The pieces of the content:

| Tag | Piece |
|---|---|
| 1, 2 | end and begin of a segment |
| 3, 4 | text in Latin-1, text in another character set |
| 7 to 10 | directives, such as new line or new page |
| 11 | Bezier curve |
| 12 | line through several points; flags for drawing, filling, markers, closing and rounding |
| 13 | arc; flags for drawing, filling, pie and closing |
| 14 | set of areas to fill |
| 15 | reference to content kept elsewhere |
| 17 | picture |
| 18 | page description, such as PostScript |
| 30 | private content |

- Line styles are solid, dashed, dotted and dash-dot. Line ends are butt, round, square or an arrow.
- A picture has pixels per line, number of lines, compression, offset of the data, distance between pixels and between lines, and bits per plane. Compression is none (2), CCITT group 3 one-dimensional (3), group 3 two-dimensional (4), group 4 (5) or private (1).
- Colour models are monochrome, multispectral, a lookup table, RGB, CMY, YUV, HSV, HLS and YIQ. A DDIF file can point to other files (DDIF, text, binary or PostScript). Netpbm's pictures are stored uncompressed with the colour parts interleaved by pixel. The source of pnmtoddif shows the smallest structure needed to hold one picture.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 913](https://github.com/Hawkynt/PNGCrushCS/issues/913)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DDIF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DDIF), CC0
- <https://typewritten.org/Manual/DEC/Ultrix/3.1D/mips/man1/cdoc.html>
- <https://www.unix.com/man-page/ultrix/5/ddif>
- [Digital Technical Journal v2 n1](https://bitsavers.org/pdf/dec/dtj/dtj_v02-01_1990.pdf)
- [pnmtoddif](https://netpbm.sourceforge.net/doc/pnmtoddif.html)
- [CDA Reference Manual, volume 1](https://bitsavers.org/pdf/dec/vax/vms/layered_product/CDA/AA-PBD3A-TE_CDA_Reference_Manual_Volume_1_199006.pdf)
- [CDA Reference Manual, volume 2](https://bitsavers.org/pdf/dec/vax/vms/layered_product/CDA/AA-PC02A-TE_CDA_Reference_Manual_Volume_2_199006.pdf)
- [ddif_enc_dec.c](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Flib%2Fdwt%2Fddif_enc_dec.c)
- [bell.ddif](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fbell.ddif) and [clocktower.ddif](https://archive.org/download/ultrix-4.3-src/Ultrix%204.3-X-src.tar/.%2Fdec%2Fclients%2FDDIF_graphics%2Fclocktower.ddif), first bytes looked at
- <https://archive.org/details/vms-condist-1989-11>
