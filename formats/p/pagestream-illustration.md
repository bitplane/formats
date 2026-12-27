---
id: pagestream-illustration
name: "PageStream illustration (IFF ILUS)"
also_known_as: ["IFF ILUS"]
kinds: ["vector"]
extensions: ["ilus"]
mime_types: []
platforms: ["Amiga", "Classic Mac OS", "macOS", "Windows", "Linux", "MorphOS"]
developers: ["Soft-Logik Publishing", "Deron Kazmaier"]
first_released: "<=1995"
date_basis: "sourced limit: the first year in the copyright line of the maker's description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pageStreamIllustration"]
opened_by: "closed program only"
status: researched
needs: ["versions"]
---

# PageStream illustration (IFF ILUS)

A vector drawing made for PageStream, a desktop publishing program for the Amiga, Atari ST, Mac, Windows and Linux. It is a part of the program's own document format, IFF DOC, and can also stand alone as a drawing.

## How to recognise it

An IFF file: `FORM` at offset 0 and `ILUS` at offset 8. From TrID, whose definition was made from 8 files.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PageStream (closed), up to 5.1 for Windows and MorphOS | reads and writes the drawings. Its help says that the export has no limits |

The source code of PageStream's own filter for the format can be had, see below. No other reader was found.

## Documentation

- [IFF DOC file format](https://pagestream.org/pagestream/downloads/docs/IFFDOC.txt), by Deron Kazmaier, copyright 1995 to 2013: the maker's own description of the documents, with a chapter on `ILUS`. It may be used freely
- [Source code of the IFF ILUS filter](https://pagestream.org/?action=Documents&id=1255), put there in June 2000. It was not opened for this page
- PageStream's help on [importing](https://pagestream.org/?action=Documents&id=766) and [exporting graphics](https://pagestream.org/?action=Documents&id=767)

## Samples

- [CDLogoIFFILUS](https://aminet.net/package/text/dtp/CDLogoIFFILUS) at Aminet: a drawing saved by PageStream 3.3a in July 1998

## Original software

- [Demos of PageStream 5](https://pagestream.org/?action=Downloads) at the maker's site: 5.1.2 (2022) for Windows and MorphOS, older ones for Mac OS X and Linux
- [Commodore Amiga Applications](https://archive.org/details/CommodoreAmigaApplicationsADF) at the Internet Archive has disks of PageStream 2 and 3 for the Amiga, among them 3.0 (1994) and 3.2 (1996)
- [Demo of PageStream 2.2](https://aminet.net/package/text/dtp/pgs22demo) for the Amiga (1993) at Aminet. It can't save
- [PageStream 2 quick start manual](https://archive.org/details/page-stream-2-quick-start-manual-june-1991) (1991) at the Internet Archive

None of them was opened for this page.

## Related formats

- [DR2D](../d/dr2d.md): another IFF vector drawing from the Amiga

## Technical specification

This follows the maker's description. All of it is IFF: blocks with a 4-letter name and a length.

**Values:** `COORD` is a 32-bit number with sign, in steps of 1/1,828,800 inch. `ANGLE` has 32 bits, in steps of 0.001 degree. `SCALE` has 16 bits, in steps of 0.1 %. `EMS` has 16 bits, in steps of 0.0001 em.

**`FORM ILUS`** holds the objects of a page, or a drawing that stands alone. It can have:

- page blocks: `PGDM` (marks, then left, top, right and bottom, then the same four for the bleed), `MRGN` (margins and columns), `GRID`, and `VGUI` and `HGUI` (guide lines)
- names and notes: `NAME`, `ANNO`, `AUTH`, `(C) `, `FILE`, `REVS`, `HLID`
- `CTAG`: attributes as text
- `FORM CTXT`: text
- `IOBJ`: an object. There is a block `IOBJ` for ordinary ones, and a `FORM IOBJ` for large ones, which can hold a `FORM ILBM` picture or EPS

**`IOBJ`** is made of smaller pieces with a name of two letters:

| Piece | What it is |
|---|---|
| `OB` | in every object: marks (32 bits), type (16 bits), the four sides of the surrounding box. Marks: 1 locked, 2 constrained, 4 don't print, 0x100 filled, 0x200 with a line |
| `RT` | rotation: marks, slant, twist, and the point to turn about |
| `AT` | line and fill, as a text with commands |
| `TC`, `TL`, `TW` | text container, text link, how text runs around the object |
| `FR`, `LY` | frame, layer |
| `GR`, `DR`, `CX` | group, drawing, complex object |
| `BX`, `RB` | box, box with round corners |
| `LN`, `EL`, `AR` | line, ellipse, arc |
| `PO` | regular polygon, also as a star, a gear and other shapes |
| `GD`, `G3` | grid, 3D grid |
| `CO` | text column |
| `PA`, `PD` | path and its data: move, line, curve with two control points, arc, close |
| `PI`, `PS` | picture (with a `FORM ILBM`), EPS |

The description gives the fields of each piece. It doesn't say how the name and the length of a piece are stored.

## Open questions and notes

- PageStream began as Publishing Partner for the Atari ST. No source says with which version the ILUS format arrived. The description's copyright begins in 1995.
- Text strings TrID found in every sample include the colour names MAGENTA, YELLOW, BLACK, GREEN, WHITE and BLUE.

## Sources

- Date and layout: [IFF DOC file format](https://pagestream.org/pagestream/downloads/docs/IFFDOC.txt)
- [Overview](https://pagestream.org/?id=1235) and [downloads](https://pagestream.org/?action=Downloads) at the maker's site
- Readme of the [demo of PageStream 2.2](https://aminet.net/package/text/dtp/pgs22demo): name of the maker
- [Readme of CDLogoIFFILUS](https://aminet.net/package/text/dtp/CDLogoIFFILUS)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PageStream Illustration (IFF ILUS))
- <https://en.wikipedia.org/wiki/PageStream>
