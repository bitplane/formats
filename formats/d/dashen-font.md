---
id: dashen-font
name: "Dashen font (PFT)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["pft"]
mime_types: []
platforms: []
developers: ["Dashen Engineering"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "platform", "samples", "original software", "specification"]
---

# Dashen font (PFT)

A font of the program Dashen. It holds the same letters twice: as pixels for the screen, and in the form that HP laser printers load. The second part can be missing.

## How to recognise it

There is no signature. At offset 14 there are four bytes `FF`, because the character with code 0 is not in the font.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- monobit, [`dashen.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apps/dashen.py)

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. Tadias Magazine calls it the first usable word processor for the Ethiopic script.

## Related formats

None recorded yet.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | not known |
| 4 | 2 | height of a line |
| 6 | 2 | perhaps the width of a cell |
| 8 | 2 | perhaps a version. 4 in files with a printer font, 3 in files without |
| 10 | 1 | perhaps the left edge |
| 11 | 1 | perhaps the right edge |
| 12 | 1 | top: height above the baseline |
| 13 | 1 | bottom |
| 14 | 256 × 4 | for each code the offset of the character, counted from 1,070; −1 if there is none |
| 1,038 | 32 | not known |
| 1,070 | | the characters |

**Character.** Width (1 byte), shift (1), height (1) and the pixels. They are stored in bands of 8 rows, from the top down. A band has one byte for each column, from left to right, with the highest bit at the top. 1 is ink. The number of bands is the height divided by 8, rounded up. Rows that go beyond the height are thrown away.

The top row lies "top" minus "shift" plus 1 rows above the baseline.

After the last character there may be 256 bytes that give the codes in another order, and after them a font in HP's PCL language.

## Open questions and notes

- This page rests on one reader, the one in monobit. Its author calls the meaning of the header a guess.
- The reader goes through the characters one after the other and does not use the offsets.
- It also has a remark about a version 1 in which a character has only one byte in front of it. It does not read that version.

## Sources

- Date: no source
- [`dashen.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apps/dashen.py)
- Maker: [Tadias Magazine, interview with Fesseha Atlaw](https://site-7328824.woop.host/?p=95538), the founder of Dashen Engineering
