---
id: adobe-sing-glyphlet
name: "Adobe SING glyphlet (GAI)"
also_known_as: ["Smart INdependent Glyphlet"]
kinds: ["vector"]
extensions: ["gai"]
mime_types: []
platforms: ["Windows", "Macintosh"]
developers: ["Adobe"]
first_released: "<=2008"
date_basis: "sourced limit: the date of the article"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "software that opens it"]
---

# Adobe SING glyphlet (GAI)

One single letter in a file of its own. It is used for Chinese, Japanese and Korean signs that a font lacks. The file can belong to a certain font, and it goes into the document, so that the sign is there on other computers too.

## How to recognise it

TrID gives an OpenType file: `OTTO`, five tables, among them `META` and `SING`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Adobe Illustrator CS2 and later | makes them, with a plug-in named GCT |
| Adobe SING Glyphlet Manager | adds and removes them |
| SigMaker (FontLab), SINGEdit (Musashi System) | make them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CJK Type Blog, 2008: SING](https://ccjktype.fonts.adobe.com/2008/11/sing.html) (in Chinese), by the maker

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Compact Font Format (CFF)](../c/compact-font-format.md): the outlines inside, according to the names of the tables in TrID's list

## Technical specification

None found. From the marks in TrID's list the file is an OpenType font with the tables `BASE`, `CFF `, `META`, `SING` and `cmap`.

## Open questions and notes

None recorded yet.

## Sources

- [TrID's list](https://mark0.net/soft-trid-deflist.html): the marks
- [CJK Type Blog, 2008: SING](https://ccjktype.fonts.adobe.com/2008/11/sing.html)
