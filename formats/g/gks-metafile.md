---
id: gks-metafile
name: "GKS metafile"
also_known_as: ["GKSM"]
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Unix", "VMS"]
developers: ["ISO"]
first_released: "1985"
date_basis: "sourced; the year of the standard"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# GKS metafile

A record of a session with GKS, the Graphical Kernel System, which was the first ISO standard for computer graphics. Programs that drew with GKS could save what they had drawn to such a file and play it back later on another device.

## How to recognise it

Begins with the letters `GKSM` in the layout of annex E. The name of the author or the installation follows and can fill 40 bytes; in files from Sun's GKS it contains `SunGKS` at offset 24 (libmagic). Files from XGKS have `XPPLP Profile F 1.0` there.

## Versions and variants

| Kind | Defined in |
|---|---|
| GKS metafile (GKSM), a log of the session | annex E of the GKS standard |
| GKS session metafile | annex H, added in 1991; built from [CGM](../c/cgm.md) elements |
| NDC metafile | ISO/IEC 7942-2:1997 |

## What opens it

| Program | What it does |
|---|---|
| [XGKS](https://github.com/NOAA-PMEL/Ferret/blob/89f53cb33aab44906d78b508dabb6eae2e6208df/xgks/README) (open source) | GKS for the X window system, by the University of Illinois and IBM; reads and writes the text form |
| [gksm2ps](https://github.com/NOAA-PMEL/Ferret/blob/89f53cb33aab44906d78b508dabb6eae2e6208df/gksm2ps/gksm2ps.c) (open source) | turns metafiles into PostScript or shows them; by Larry Oolman, University of Wyoming, 1991, with changes by NOAA |

Both are kept in the source of [Ferret](https://github.com/NOAA-PMEL/Ferret), NOAA's program for ocean and climate data.

## Documentation

- [RFC 965](https://www.rfc-editor.org/rfc/rfc965.txt) (December 1985): its appendix A repeats most of annex E from the draft of the GKS standard, with all items
- [DEC GKS Reference Manual, volume I](https://archive.decromancer.ca/vtda.org/docs/computing/DEC/VMS/AA-HW43C-TE_DEC_GKS_Reference_Manual_Volume_I_Apr1989.pdf) (April 1989, scan of 41 MB): chapter 10 tells how DEC's program writes and reads these files. The layout is in appendix E, which is not in this volume.
- [ISO 7942:1985, Amendment 1 (1991)](https://cdn.standards.iteh.ai/samples/14916/03ec1554545d4c3096e5b96becef9007/ISO-7942-1985-Amd-1-1991.pdf): the first pages, with the start of the session metafile; the rest is sold
- [Enderle, Kansy, Pfaff: "The GKS Metafile"](https://link.springer.com/chapter/10.1007/978-3-642-96707-8_12), a book chapter of 1984, sold (not read)
- [ANSI X3.124-1985](https://archive.org/details/bitsavers_ansiX3X3.1elSystemGKSFunctionalDescription_27112590), the American edition of the GKS standard (scan): annex E has the whole layout. The annex says that it isn't part of the standard itself
- XGKS: [`gksm.c`](https://github.com/NOAA-PMEL/Ferret/blob/89f53cb33aab44906d78b508dabb6eae2e6208df/xgks/src/lib/gksm/gksm.c), the code that reads and writes the file

## Samples

None found yet.

## Original software

Each GKS library wrote its own files.

- [XGKS](https://github.com/NOAA-PMEL/Ferret/tree/89f53cb33aab44906d78b508dabb6eae2e6208df/xgks), 1987 to 1989: the whole source is public
- DEC GKS for VAX/VMS: [user manual of version 4.1](https://archive.org/details/bitsavers_decvaxvmsg1UserManual199002_13381996), February 1990; no copy of the program was found

IBM's [Graphical Kernel System](https://archive.org/details/graphical-kernel-system) for PCs (1984) comes with a second set of programs that save in another format, called Virtual Device Metafile (VDM), says its programmer's guide.

## Related formats

- [CGM](../c/cgm.md): the metafile standard for finished pictures
- [PHIGS archive](../p/phigs-archive.md): the counterpart for 3D

## Technical specification

**GKSM, annex E.** From RFC 965, which quotes the draft standard. The file is a record of the calls to GKS: a file header, then items, then an end item. The header has 90 bytes, all as text:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `GKSM` |
| 4 | 40 | name of the author or installation |
| 44 | 8 | date, such as `79/12/31` |
| 52 | 2 | version, 1 |
| 54 | 2 | how many letters of `GKSM` begin each item, 0 to 4 |
| 56 | 2 | length of the item number |
| 58 | 2 | length of the field for the item's length |
| 60 | 2 | length of a whole number |
| 62 | 2 | length of a real number |
| 64 | 2 | 1 if numbers are text, 2 if they are binary |
| 66 | 2 | 1 if real numbers are stored as such, 2 if as whole numbers |
| 68 | 11 | the whole number that stands for 0.0 |
| 79 | 11 | the whole number that stands for 1.0 |

(The offsets were added up from the sizes.) An item has the letters, its number, its length and its data:

| Item | Meaning |
|---|---|
| 0 | end of the file |
| 1 to 6 | clear, redraw, update, when to draw, message, escape |
| 11 to 16 | line, markers, text, filled area, grid of colours, other shapes |
| 21 to 44 | settings such as line type, text height and colour number |
| 51 to 56 | tables of the device; 56 sets a colour |
| 61, 71, 72 | clipping, window and viewport |
| 81 to 84, 91 to 95 | segments, which are groups of drawing steps |
| over 100 | defined by the user |

A line, item 11, has the number of points and then the points, as fractions of the drawing area. The binary form of numbers isn't defined, so such files can only be moved between like machines. DEC's manual says that the contents of the items differ from one GKS program to another.

**Session metafile, annex H.** From the pages that could be read: a file is one session. It stands between the elements BEGIN GKS SESSION METAFILE and END GKS SESSION METAFILE, with a description and then the body. Unlike in CGM, nothing has a default value, so the writer stores every setting at the start.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Graphical_Kernel_System> (ISO 7942 was ratified in 1985)
- <https://cdn.standards.iteh.ai/samples/14916/03ec1554545d4c3096e5b96becef9007/ISO-7942-1985-Amd-1-1991.pdf>
- [PPPL: CGM supplement](https://w3.pppl.gov/ngdoc/ng/supplements/cgm_supp/cgm_supp.html), for annex E
- <https://www.rfc-editor.org/rfc/rfc965.txt>
- DEC GKS Reference Manual, volume I, chapter 10 (linked above)
- `file`: [its magic file for images](https://github.com/file/file/blob/30349adcf563d00c361ead15fd93b336565d2ae8/magic/Magdir/images), for `GKSM` and `SunGKS`
