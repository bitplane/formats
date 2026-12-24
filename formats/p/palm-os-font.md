---
id: palm-os-font
name: "Palm OS font"
also_known_as: ["NFNT", "nfnt", "afnx", "FontTypeV2"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["pdb", "prc"]
mime_types: []
platforms: ["Palm OS"]
developers: ["Palm"]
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
needs: ["date", "samples"]
---

# Palm OS font

Dot fonts for Palm's pocket computers. At first they were the same as those of the Macintosh. Later kinds hold the letters in several sharpnesses, for screens with more pixels. They are kept inside a program (`.prc`) or a database (`.pdb`).

## How to recognise it

A database of fonts has `FontFont` at offset 60: the type and the maker. The first two bytes of a font tell its kind:

| Start | Kind |
|---|---|
| `90 00` | `NFNT`, one sharpness |
| `92 00` | `nfnt`, version 2, several |
| `00 92` | `afnx`, the same for newer Palms with ARM chips |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/palm/palm.py) (Python) | reads all three kinds, alone or in a `.pdb` or `.prc` file. Not letters of one and a half times the sharpness |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [monobit: `palm.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/palm/palm.py) and [`nfnt2.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/palm/nfnt2.py), source of a reader, with quotes from Palm's papers

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Macintosh bitmap font (FONT and NFNT)](../m/mac-nfnt-font.md): what it was taken from
- [Palm GrayFont](../p/palm-grayfont.md): fonts with soft edges

## Technical specification

From the source of monobit.

**File.** `.pdb` and `.prc` begin with 78 bytes, high byte first: 32 for the name, flags, version, dates and other fields, the type at 60 and the maker at 64, and at 76 the number of entries. An entry in a `.pdb` has 8 bytes: place of the data, flags, and a number of 3 bytes. In a `.prc` it has 10: a type of 4 letters, a number of 2 bytes and the place.

**`NFNT`** is a [Macintosh bitmap font (FONT and NFNT)](../m/mac-nfnt-font.md).

**`nfnt`** begins with the same 26 bytes. Then:

| Offset | Size | Meaning |
|---|---|---|
| 26 | 2 | version |
| 28 | 2 | number of pictures |
| 30 | 6 each | sharpness, 2 bytes, and place of the picture from the start of the font, 4 bytes |
| | 2 each | columns, one for each character, one for the sign for missing ones, and one more |
| | 2 each | widths, one for each character and one for the missing sign |
| | | pictures |

The sharpness is 72 for the plain screen, 108 for one and a half, 144 for double, 216 for triple and 288 for fourfold. All measures and tables are for 72. For 144 they count double: twice the rows, and rows twice as long.

**`afnx`** has the low byte first. It has two more unknown words: one after the number of pictures, and one in each entry between sharpness and place.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [monobit: `palm.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/palm/palm.py)
- [`nfnt2.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/palm/nfnt2.py)
