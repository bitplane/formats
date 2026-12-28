---
id: mac-font-suitcase
name: "Macintosh font suitcase"
also_known_as: ["DFONT", "Data Fork Suitcase", "resource fork font"]
kinds: ["document, catalogue or container"]
extensions: ["dfont", "suit", "sui", "rsrc"]
mime_types: []
platforms: ["Classic Mac OS", "macOS"]
developers: ["Apple"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["osXDataForkFont", "macOSFont"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Macintosh font suitcase

The file in which the Macintosh keeps fonts. It can hold many, both of dots and TrueType, with a list of typefaces, sizes and styles. On the classic Mac OS the fonts are in the resource fork, a second part that a Mac file has beside its data. Mac OS X brought `.dfont`, where the same bytes are the plain content of the file.

## How to recognise it

A `.dfont` file, or a resource fork saved as a file, begins with `00 00 01 00`. That is only the place where the data begins, and other files with resources have it too.

## Versions and variants

| Kind | Where the fonts are |
|---|---|
| suitcase | in the resource fork. Copied to another computer, the file can seem empty |
| `.dfont` | in the file itself |

## What opens it

| Program | What it does |
|---|---|
| macOS | both kinds |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apple/dfont.py) (Python) | dot fonts; reads and writes the file, also from MacBinary and similar wrappers |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [monobit: `dfont.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apple/dfont.py), source of a reader, with the numbers of figures in Apple's books
- [Wikipedia: Fonts on Macintosh](https://en.wikipedia.org/wiki/Fonts_on_Macintosh)

## Samples

None recorded yet.

## Original software

- [Macintosh System Software 1.0](https://archive.org/details/MacintoshSystemSoftware1.0AppleComputerInc.1984) (Apple, 1984)
- [System 1.1 with Finder 1.1g](https://archive.org/details/mac-os-system-1.1-finder-1.1g-macintosh-system-disk-apr-1984-3.5-400k) (April 1984)
- [System 6.0.8](https://archive.org/details/apple-macintosh-system-608-l-us-systemdisk-hd) (1992)

None of them was opened for this page.

## Related formats

- [Macintosh bitmap font (FONT and NFNT)](../m/mac-nfnt-font.md) and [Macintosh Japanese bitmap font (fbit and HFNT)](../m/mac-fbit-font.md): dot fonts inside

## Technical specification

From the source of monobit. Numbers have the high byte first.

**Header**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of the data, mostly 256 |
| 4 | 4 | place of the map |
| 8 | 4 | length of the data |
| 12 | 4 | length of the map |
| 16 | 240 | not used |

**Data.** For each resource 4 bytes with its length, and then its bytes.

**Map**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 22 | not used in a file |
| 22 | 2 | flags |
| 24 | 2 | place of the list of types, from the start of the map |
| 26 | 2 | place of the list of names, from the start of the map |

The list of types begins with a word, the number of types less 1. For each type follow 4 letters, a word with the number of resources less 1, and a word with the place of their list, counted from the start of the list of types. An entry there has 12 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of the resource |
| 2 | 2 | place of its name in the list of names, or `FFFF`. A name begins with a byte for its length |
| 4 | 1 | flags |
| 5 | 3 | place of its bytes, from the start of the data |
| 8 | 4 | not used in a file |

**Types for fonts**

| Type | What it holds |
|---|---|
| `FONT`, `NFNT` | a dot font |
| `fctb` | colours for one of these |
| `FOND` | a family: which font to take for each size and style, widths and kerning |
| `sfnt` | a TrueType or OpenType font |
| `fbit`, `HFNT` | dot fonts for Japanese |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html): the ending `.sui`
- [monobit: `dfont.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apple/dfont.py)
- [Wikipedia: Fonts on Macintosh](https://en.wikipedia.org/wiki/Fonts_on_Macintosh)
