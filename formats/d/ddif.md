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
opened_by: "nothing found"
status: researched
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# DDIF

DDIF (Digital Document Interchange Format) is a compound document format by Digital Equipment Corporation, part of its Compound Document Architecture (CDA). It can hold text, drawings and pictures, and was meant as a middle format between word processors. It is written in DDIS, a form of ASN.1.

## How to recognise it

Files begin with `ff ff 7f`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| DEC CDA converters (Ultrix, OSF/1, VMS) | original program: `cdoc` converts between DDIF and other document formats |
| Netpbm pnmtoddif | writes only: one uncompressed picture, 1-bit, 8-bit grey or 24-bit colour |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

No open reader was found.

## Documentation

- [ddif(5)](https://www.unix.com/man-page/ultrix/5/ddif), Ultrix manual page: overview only
- [cdoc(1)](https://typewritten.org/Manual/DEC/Ultrix/3.1D/mips/man1/cdoc.html), Ultrix manual page for the converter
- [Digital Technical Journal, volume 2 number 1](https://bitsavers.org/pdf/dec/dtj/dtj_v02-01_1990.pdf) (1990): issue on the Compound Document Architecture, with a paper on DDIF's design
- [pnmtoddif](https://netpbm.sourceforge.net/doc/pnmtoddif.html), Netpbm manual page

### More links

- [DDIF man page](http://www.itec.suny.edu/scsys/unix/doc/V4.0F/docs/html/MAN/MAN4/0013____.HTM)
- [Slides from DDIF presentations](http://www.textfiles.com/bitsavers/pdf/dec/vax/ddif/Digital_Document_Interchange_Format_Presentations_Jul86.pdf), July 1986

## Samples

None recorded yet.

## Original software

- Netpbm pnmtoddif, open source; writes pictures only; a third party's program
- DEC's own converters were not found

## Related formats

None recorded yet.

## Technical specification

Not written yet. What is known: the file is a DDIS stream (tag, length, value, as in ASN.1). A DDIF file can point to other files (DDIF, text, binary or PostScript). Netpbm's pictures are stored uncompressed with the colour parts interleaved by pixel. The source of pnmtoddif shows the smallest structure needed to hold one picture.

## Open questions and notes

- Other work: PNGCrushCS open issue #913 (DEC DDIF (Digital Document Interchange Format) images)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DDIF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DDIF), CC0
- <https://typewritten.org/Manual/DEC/Ultrix/3.1D/mips/man1/cdoc.html>
- <https://www.unix.com/man-page/ultrix/5/ddif>
- [Digital Technical Journal v2 n1](https://bitsavers.org/pdf/dec/dtj/dtj_v02-01_1990.pdf)
- [pnmtoddif](https://netpbm.sourceforge.net/doc/pnmtoddif.html)
