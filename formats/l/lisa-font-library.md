---
id: lisa-font-library
name: "Apple Lisa font library"
also_known_as: ["Lisa font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["bin"]
mime_types: []
platforms: ["Apple Lisa"]
developers: ["Apple"]
first_released: "<=1983"
date_basis: "sourced limit: the date of the first Lisa Office System"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Apple Lisa font library

All fonts of the Apple Lisa in one file. The Lisa was Apple's computer with windows and a mouse before the Macintosh. Its fonts have the same layout as the first Mac fonts, but could be packed.

## How to recognise it

No mark was found.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apple/lisa.py) (Python) | reads it, packed fonts too |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Rebecca Bettencourt: Apple Lisa Font Format](https://www.kreativekorp.com/swdownload/lisa/AppleLisaFontFormat.pdf) (not checked: the site refuses automated readers)
- [monobit: `lisa.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apple/lisa.py) and [`nfnt.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apple/nfnt.py), source of a reader made after that paper

## Samples

None recorded yet.

## Original software

- [Lisa Office System 1.0](https://archive.org/details/los-1.0-en) (Apple, January 1983, Lisa)
- [Lisa Office System 3.1](https://archive.org/details/apple-lisa-profile-hd-disk-images-for-lisaem-and-idle-lisa-office-system-3.1-lis): hard disk images for emulators
- [Apple Lisa disks in French](https://archive.org/details/apple-lisa-french-disks) (release 3)
- [Apple Lisa Software](https://archive.org/details/apple-lisa-software): a large collection of disk images and firmware

None of them was opened for this page.

## Related formats

- [Macintosh bitmap font (FONT and NFNT)](../m/mac-nfnt-font.md): the layout of each font, with all its fields

## Technical specification

From the source of monobit. Numbers have the high byte first. A word has two bytes.

**Start.** A word with the length of the header in words, less 4, and a word with the number of fonts. Then for each font:

| Size | Meaning |
|---|---|
| 1 | length of the name |
| | name, and a byte more if needed for an even place |
| 4 | start of the font |
| 4 | end of the font |
| 4 | start of its measures |
| 4 | end of its measures |

These places are counted in words from the end of the header. In bytes from the start of the file, a font begins at 4 + 2 × (start + the first word of the file).

**A font** is a [Macintosh bitmap font (FONT and NFNT)](../m/mac-nfnt-font.md). The highest bit of its first byte must be set, or else monobit leaves it out as something other than a dot font.

**Packed font.** Bit 7 of the first word is set. Then come 4 bytes with the packed length, 4 bytes with the full length, and the packed bytes. They are read from the end to the start:

1. Take a byte. Its bits are eight orders, the lowest bit first.
2. 1 writes a zero byte. 0 takes the next byte, still going backwards, and writes it.
3. Go on with the next byte until all are used.
4. Turn the result round. It is the font after its first word.
5. In the picture, each row has only what differs from the row above. Combine each row with the one before it by exclusive or.

## Open questions and notes

- Fonts with measures for printers are in the file too. Their layout was not looked up.

## Sources

- Date: [archive.org](https://archive.org/details/los-1.0-en) gives 19 January 1983 for the Lisa Office System 1.0. It was not checked that this version has the font library
- [Rebecca Bettencourt: Apple Lisa Font Format](https://www.kreativekorp.com/swdownload/lisa/AppleLisaFontFormat.pdf)
- [monobit: `lisa.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apple/lisa.py)
- [`nfnt.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apple/nfnt.py)
