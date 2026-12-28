---
id: palm-grayfont
name: "Palm GrayFont"
also_known_as: ["GrFn"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["pdb", "prc"]
mime_types: []
platforms: ["Palm OS"]
developers: ["Alexander R. Pruss"]
first_released: "<=2004"
date_basis: "sourced limit: the date in `grayfont.h`, 10 February 2004"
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

# Palm GrayFont

Fonts with soft, grey edges for Palm's pocket computers. They were not part of the system. Programs brought them along with a library, GrayFont, that drew them.

## How to recognise it

In a Palm file by two kinds of entries: one of the type `GrFn`, and others with names such as `GU14`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/palm/grayfont.py) (Python) | reads version 2 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [monobit: `grayfont.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/palm/grayfont.py), source of a reader, with quotes from `GrayFormat.txt`, a description in the font tool FontConv
- [GrayFormat.txt](https://github.com/nsbasic-archive/NS-Basic-for-Symbian-OS/blob/0337e87ad1ea1bec3673788ed5a4db1fb73f7e9c/Font%20Hacking/PalmFontConv160full/GrayFormat.txt): the maker's own description of the format, in a copy of PalmFontConv
- [grayfont.c](https://github.com/nsbasic-archive/NS-Basic-for-Symbian-OS/blob/0337e87ad1ea1bec3673788ed5a4db1fb73f7e9c/Font%20Hacking/PalmFontConv160full/grayfont.c) and [grayfont.h](https://github.com/nsbasic-archive/NS-Basic-for-Symbian-OS/blob/0337e87ad1ea1bec3673788ed5a4db1fb73f7e9c/Font%20Hacking/PalmFontConv160full/grayfont.h): the maker's library that draws the fonts

## Samples

None recorded yet.

## Original software

- [PalmFontConv](https://sourceforge.net/projects/palmfontconv/files/), Windows, with source, by the maker of the format: version 1.63 (`FontConvForPalmOS163full.zip`); [older versions](https://sourceforge.net/projects/palmfontconv/files/OldFiles/) from 0.1b of June 2003 on
- [Copy of an older version on GitHub](https://github.com/nsbasic-archive/NS-Basic-for-Symbian-OS/tree/0337e87ad1ea1bec3673788ed5a4db1fb73f7e9c/Font%20Hacking/PalmFontConv160full), unpacked; [togray.exe](https://github.com/nsbasic-archive/NS-Basic-for-Symbian-OS/blob/0337e87ad1ea1bec3673788ed5a4db1fb73f7e9c/Font%20Hacking/PalmFontConv160full/togray.exe) makes the grey fonts

## Related formats

- [Palm OS font](../p/palm-os-font.md): the system's own fonts, and the file around both
- [Palm bitmap](../p/palm-bitmap.md): the kind of picture inside

## Technical specification

From the source of monobit. Numbers have 2 bytes, the high one first; there are also files with the low one first. Places are counted from the start of the entry.

**`GrFn`**

| Offset | Meaning |
|---|---|
| 0 | version, 2. Versions 3 and 4 have been seen, but are not worked out |
| 2 | first character |
| 4 | last character |
| 6 | how far the widest character moves the pen |
| 8 | height in rows |
| 10 | rows above the baseline |
| 12 | rows below it |
| 14 | rows between lines |
| 16 | number of entries with letters |
| 18 | place of the list of these entries |
| 20 | place of the list of characters |
| 22 | smallest left offset, 0 or negative. Not in version 1 |
| 24 | how far letters reach over at the right. Not in version 1 |
| 26 | 8 bytes, not used |

*Entries with letters*, 8 bytes each: first character, last character, number of the entry, 0.

*Characters*, 12 bytes each: left offset, how far to move on, width of the picture, which entry of the list above has it (counted from 1, or 0 if it is missing), its place in that entry's own list, 0.

**`G` entries.** The second letter of the type tells how the letters stand: `U` upright, `L` turned to the left, `R` turned to the right. The third is the version of the pictures, 1 or 3, and the last is the number of bits for a pixel, 4.

Such an entry begins with pairs of numbers, place and length of each picture. There is no count: the first place tells where the list ends. The pictures are common Palm bitmaps without a palette. They can be packed: before every 8 bytes of a row stands a byte that tells, from its highest bit on, which of them differ from the row above. Only those are stored.

## Open questions and notes

None recorded yet.

## Sources

- Date, maker: [grayfont.h](https://github.com/nsbasic-archive/NS-Basic-for-Symbian-OS/blob/0337e87ad1ea1bec3673788ed5a4db1fb73f7e9c/Font%20Hacking/PalmFontConv160full/grayfont.h)
- [monobit: `grayfont.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/palm/grayfont.py)
