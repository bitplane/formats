---
id: ddif
name: "DDIF"
also_known_as: []
kinds: ["vector"]
extensions: ["ddif"]
mime_types: []
platforms: []
developers: []
first_released: "~1986"
date_basis: "sourced"
registry_ids:
  just_solve: "DDIF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# DDIF

DDIF (Digital Document Interchange Format) is a compound document file format developed by Digital Equipment Corporation as part of something called CDA (Compound Document Architecture). It can store text, graphics, audio, and other data types.

It is based on a format called [DDIS](https://fileformats.archiveteam.org/wiki/DDIS) (Digital Data Interchange Syntax), which is based on [ASN.1](https://fileformats.archiveteam.org/wiki/ASN.1).

## How to recognise it

Files begin with `ff ff 7f`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| DEC CDA converters (Ultrix, OSF/1, VMS) | original program: cdoc and ddiftext; no open converter found |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): pnmtoddif (write-only)

## Documentation

- Notes: ddif(5) and DDIF(4) manual pages, Digital Technical Journal v2 n1 1990

### More links

- [DDIF man page](http://www.itec.suny.edu/scsys/unix/doc/V4.0F/docs/html/MAN/MAN4/0013____.HTM)
- [Digital Technical Journal, Volume 2, Number 1: Compound Document Architecture](http://www.textfiles.com/bitsavers/pdf/dec/dtj/dtj_v02-01_1990.pdf)
- [Slides from DDIF presentations](http://www.textfiles.com/bitsavers/pdf/dec/vax/ddif/Digital_Document_Interchange_Format_Presentations_Jul86.pdf)

## Samples

None recorded yet.

## Original software

- netpbm pnmtoddif; any, open source; full program
- Best starting point available: a program that writes it
- Remark: third party's writer, pictures only; DEC's own converters were not found

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Other work: PNGCrushCS open issue #913 (DEC DDIF (Digital Document Interchange Format) images)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DDIF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DDIF), CC0
- <https://typewritten.org/Manual/DEC/Ultrix/3.1D/mips/man1/cdoc.html>
- <https://www.unix.com/man-page/ultrix/5/ddif>
