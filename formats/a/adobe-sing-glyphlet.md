---
id: adobe-sing-glyphlet
name: "Adobe SING glyphlet (GAI)"
also_known_as: ["Smart INdependent Glyphlet"]
kinds: ["vector"]
extensions: ["gai"]
mime_types: []
platforms: ["Windows", "Macintosh"]
developers: ["Adobe"]
first_released: "2004"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "samples"]
---

# Adobe SING glyphlet (GAI)

One single letter in a file of its own. It is used for Chinese, Japanese and Korean signs that a font lacks. The file can belong to a certain font, and it goes into the document, so that the sign is there on other computers too.

## How to recognise it

A small OpenType file. It has the tables `META` and `SING` but not those with which a font shows up in the font menu, such as `name` and `OS/2`. By TrID's list it begins with `OTTO` and has five tables.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [spot](https://github.com/adobe-type-tools/afdko/tree/21f20b682c23d937892e4929a0deae4b69418b6e/c/spot) in Adobe's AFDKO (C) | reads the `META` and `SING` tables and writes them out as text |
| [FontTools](https://github.com/fonttools/fonttools/tree/4.50.0/Lib/fontTools/ttLib/tables) up to 4.50 at least (Python) | reads and writes the two tables. The newest version no longer has them |
| Adobe Illustrator CS2 and later | makes them, with a plug-in named GCT |
| Adobe InDesign CS2 and CS3, versions for Chinese, Japanese and Korean | use them |
| Adobe SING Glyphlet Manager | adds and removes them |
| SigMaker (FontLab), SINGEdit (Musashi System) | make them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CJK Type Blog, 2008: SING](https://ccjktype.fonts.adobe.com/2008/11/sing.html) (in Chinese), by the maker
- [Ken Lunde: Legacy Gaiji Solutions & SING](https://ccjktype.fonts.adobe.com/wp-content/uploads/2017/09/iuc32-lunde-s6t3-wp.pdf), Adobe, July 2008 (PDF)
- [Adobe: Glyphlet Development Kit](http://web.archive.org/web/20080627183635/http://www.adobe.com/devnet/opentype/gdk/topic.html) (archived). The kit itself, `GlyDevKit.zip`, was not saved there.
- [The Seybold Report, 18 August 2004](https://atadistance.net/wp-content/uploads/2015/10/tsr-0818_p4-7.pdf) on the new format (PDF)
- [SigMaker 3 for Macintosh: manual](https://archive.org/details/manualzilla-id-6913879), "Defining a Glyphlet"

## Samples

None recorded yet.

## Original software

- [Adobe Creative Suite 2](https://archive.org/details/creative-suite-2), trial version for Windows. Whether its InDesign can use glyphlets isn't known.
- [InDesign CS2 4.0.5 update](https://archive.org/details/ID_updater_4_0_5_CCJK_roman) for the versions for Chinese, Japanese and Korean

None of them was opened for this page.

## Related formats

- [Compact Font Format (CFF)](../c/compact-font-format.md): the outlines inside, according to the names of the tables in TrID's list

## Technical specification

From the marks in TrID's list the file is an OpenType font with the tables `BASE`, `CFF `, `META`, `SING` and `cmap`. The sign itself is glyph 1. Other forms of it, such as one for vertical text, follow.

The `SING` table, from [Adobe's source](https://github.com/adobe-type-tools/afdko/blob/21f20b682c23d937892e4929a0deae4b69418b6e/c/spot/sfnt_includes/sfnt_SING.h):

| Bytes | Content |
|---|---|
| 2 + 2 | version, 1 and 1 |
| 2 | version of the glyphlet |
| 2 | permissions |
| 2 | number of the main glyph |
| 2 | units per em |
| 2 + 2 | vertical advance and origin |
| 28 | unique name |
| 16 | MD5 sum of the `META` table |
| 1 | length of the name that follows |

The `META` table is a list of numbered texts for each glyph, in UTF-8. Its layout is in [sfnt_META.h](https://github.com/adobe-type-tools/afdko/blob/21f20b682c23d937892e4929a0deae4b69418b6e/c/spot/sfnt_includes/sfnt_META.h).

## Open questions and notes

- The first plug-in for InDesign CS came with 501 sample glyphlets, made from the font Kozuka Mincho. They were not found.

## Sources

- Date: [The Seybold Report, 18 August 2004](https://atadistance.net/wp-content/uploads/2015/10/tsr-0818_p4-7.pdf), by which Adobe announced it on 8 April
- [Ken Lunde: Legacy Gaiji Solutions & SING](https://ccjktype.fonts.adobe.com/wp-content/uploads/2017/09/iuc32-lunde-s6t3-wp.pdf)
- [Adobe: Glyphlet Development Kit](http://web.archive.org/web/20080627183635/http://www.adobe.com/devnet/opentype/gdk/topic.html)
- [AFDKO: SING.c](https://github.com/adobe-type-tools/afdko/blob/21f20b682c23d937892e4929a0deae4b69418b6e/c/spot/SING.c) and [META.c](https://github.com/adobe-type-tools/afdko/blob/21f20b682c23d937892e4929a0deae4b69418b6e/c/spot/META.c)
- [FontTools 4.50.0: M_E_T_A_.py](https://github.com/fonttools/fonttools/blob/4.50.0/Lib/fontTools/ttLib/tables/M_E_T_A_.py)
- [TrID's list](https://mark0.net/soft-trid-deflist.html): the marks
- [CJK Type Blog, 2008: SING](https://ccjktype.fonts.adobe.com/2008/11/sing.html)
