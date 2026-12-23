---
id: precision-graphics-markup-language
name: "Precision Graphics Markup Language"
also_known_as: []
kinds: ["vector"]
extensions: ["pgml"]
mime_types: []
platforms: []
developers: ["Adobe, IBM, Netscape, Sun Microsystems"]
first_released: "1998-04-10"
date_basis: "sourced"
registry_ids:
  just_solve: "Precision Graphics Markup Language"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples", "original software", "reverse engineering"]
---

# Precision Graphics Markup Language

Precision Graphics Markup Language (PGML) is an [XML](https://fileformats.archiveteam.org/wiki/XML)-based vector graphics format. Adobe, IBM, Netscape, and Sun Microsystems were involved in developing or promoting it. It did not catch on, though it influenced the development of [SVG](../s/scalable-vector-graphics.md).

## How to recognise it

An XML text file. TrID looks for `DOCTYPE PGML SYSTEM` and `pgml.dtd`, from 19 files.

## Versions and variants

Only the note of 10 April 1998 is known.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| ArgoUML (open source) | partial: has a PGML parser, used for its own diagram files; general PGML not claimed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [W3C Note: Precision Graphics Markup Language](https://www.w3.org/TR/1998/NOTE-PGML-19980410), 10 April 1998
- [Wikipedia: Precision Graphics Markup Language](https://en.wikipedia.org/wiki/Precision_Graphics_Markup_Language)

## Samples

None recorded yet.

## Original software

- Best starting point available: nothing found yet
- Remark: a published W3C Note

## Related formats

- [SVG](../s/scalable-vector-graphics.md): the W3C format it influenced
- [PostScript](../p/postscript.md) and [PDF](../p/pdf.md): where its drawing rules come from

## Technical specification

XML elements describe shapes, text and pictures, using the drawing rules of PostScript and PDF. It was also meant to handle scripts and simple animation.

## Open questions and notes

- a published W3C Note, so this is a reader to write and not a puzzle
- Other work: PNGCrushCS open issue #972 (VML (Vector Markup Language) and PGML)

## Sources

- Date: <https://www.w3.org/TR/1998/NOTE-PGML-19980410>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Precision_Graphics_Markup_Language), CC0
- <https://github.com/argouml-tigris-org/argouml/blob/master/src/argouml-app/src/org/argouml/persistence/PGMLStackParser.java>
- <https://www.w3.org/TR/1998/NOTE-PGML-19980410>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Precision Graphics Markup Language)
