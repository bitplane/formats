---
id: raw-bitmap-font
name: "Raw Bitmap Font (RBF)"
also_known_as: ["Rocket eBook font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["rbf"]
mime_types: []
platforms: ["Rocket eBook", "digital cameras"]
developers: ["NuvoMedia"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the Rocket eBook"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["original software", "specification"]
---

# Raw Bitmap Font (RBF)

The fonts of the Rocket eBook, an early reading device. CHDK, an extra firmware that people wrote for Canon cameras, took the format over for its menus.

## How to recognise it

The file starts with `E0 0E F0 0D 03 00 00 00`. The name follows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| CHDK | firmware for Canon cameras, draws its text with these fonts |
| [rbfEditor](https://rbfeditor.sourceforge.net/) (Python) | font editor; reads and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The eBook: format of the Rocket's font files](https://web.archive.org/web/20040402101802/http://www.the-ebook.org/news/font/index.html) (in Russian), near the end of the page
- CHDK, [`rbf_font.c`](https://github.com/mattkime/CHDK/blob/6884d63c6077bc137543f6a9b07f2f42ba3cf2fd/lib/font/rbf_font.c)
- [rbfEditor 0.2, source](https://sourceforge.net/projects/rbfeditor/files/rbfeditor/version%200.2/rbfeditor-0.2.tar.bz2/download): `rebUtils.py`, a reader and writer

## Samples

- CHDK, folder [`CHDK/FONTS`](https://github.com/mattkime/CHDK/tree/6884d63c6077bc137543f6a9b07f2f42ba3cf2fd/CHDK/FONTS): many fonts, among them [Arial14.rbf](https://github.com/mattkime/CHDK/blob/6884d63c6077bc137543f6a9b07f2f42ba3cf2fd/CHDK/FONTS/Arial14.rbf), [AriUni14.rbf](https://github.com/mattkime/CHDK/blob/6884d63c6077bc137543f6a9b07f2f42ba3cf2fd/CHDK/FONTS/AriUni14.rbf) and [Courier16b.rbf](https://github.com/mattkime/CHDK/blob/6884d63c6077bc137543f6a9b07f2f42ba3cf2fd/CHDK/FONTS/Courier16b.rbf)

## Original software

Not found. archive.org was searched on 28 December 2026 and has books for the Rocket eBook and [the guide to the program eRocket](https://archive.org/details/e-rocket-users-guide), 1998, but no program that makes its fonts. Of the maker's site, rocket-ebook.com, copies are in the web archive; their list could be read only in part, and no such program was seen in it.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, low byte first. Places count from the start of the file.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | mark |
| 8 | 64 | name |
| 72 | 4 | bytes per character |
| 76 | 4 | size in points |
| 80 | 4 | height in rows |
| 84 | 4 | greatest width |
| 88 | 4 | first character |
| 92 | 4 | last character |
| 96 | 4 | not known; rbfEditor writes 32 |
| 100 | 4 | place of the widths |
| 104 | 4 | place of the pictures |
| 108 | 4 | descent |
| 112 | 4 | extra space between lines |

The widths have one byte for each character, from the first to the last. They usually come before the pictures, but in some fonts of the device they come after them.

All pictures have the same size: the bytes per character divided by the height give the bytes per row. The top row comes first. The **lowest** bit is the left pixel, and 1 is ink. The width of a character says how many pixels of a row count.

## Open questions and notes

- The two menu fonts inside the device are in a file `menufont.resource`, which is an archive like the books of the Rocket eBook.
- The Russian page did not know the fields at 84 to 96, 108 and 112. Their meaning comes from CHDK, which reads the last two but uses neither. rbfEditor gives them the same names.
- CHDK takes the characters to be in a Windows code, and has a table that turns the DOS code for Cyrillic into it.

## Sources

- Date, maker: [Wikipedia: Rocket eBook](https://en.wikipedia.org/wiki/Rocket_eBook)
- [The eBook: format of the Rocket's font files](https://web.archive.org/web/20040402101802/http://www.the-ebook.org/news/font/index.html)
- CHDK, [`rbf_font.c`](https://github.com/mattkime/CHDK/blob/6884d63c6077bc137543f6a9b07f2f42ba3cf2fd/lib/font/rbf_font.c)
- [rbfEditor 0.2, source](https://sourceforge.net/projects/rbfeditor/files/rbfeditor/version%200.2/rbfeditor-0.2.tar.bz2/download)
