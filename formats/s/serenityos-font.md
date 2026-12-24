---
id: serenityos-font
name: "SerenityOS font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["font"]
mime_types: []
platforms: ["SerenityOS"]
developers: ["SerenityOS"]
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
needs: ["date"]
---

# SerenityOS font

Dot fonts of SerenityOS, a free operating system. They hold any part of Unicode, in groups of 256 characters.

## How to recognise it

`!Fnt`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SerenityOS](https://github.com/SerenityOS/serenity/blob/e9aaa75208509e77435b1ed9f1996336746cb38f/Userland/Libraries/LibGfx/Font/BitmapFont.cpp) (C++) | shows and edits them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SerenityOS: `BitmapFont.cpp`](https://github.com/SerenityOS/serenity/blob/e9aaa75208509e77435b1ed9f1996336746cb38f/Userland/Libraries/LibGfx/Font/BitmapFont.cpp), source of the reader and writer
- [SerenityOS: `Font.h`](https://github.com/SerenityOS/serenity/blob/e9aaa75208509e77435b1ed9f1996336746cb38f/Userland/Libraries/LibGfx/Font/Font.h), with the way the rows are read

## Samples

- [SerenityOS Fonts](https://fonts.serenityos.net/) (address from TrID's list, not opened)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the source. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `!Fnt` |
| 4 | 1 | largest width in pixels, up to 32 |
| 5 | 1 | height, up to 36 |
| 6 | 2 | length of the table of groups |
| 8 | 1 | 1 if letters have their own widths |
| 9 | 1 | pixels between letters |
| 10 | 1 | row of the baseline |
| 11 | 1 | row of the top of small letters |
| 12 | 1 | size |
| 13 | 2 | weight, 400 is normal |
| 15 | 1 | slope |
| 16 | 32 | name |
| 48 | 32 | family |
| 80 | | table of groups, pictures, widths |

**Groups.** One bit for every 256 characters of Unicode, the lowest bit of the first byte for the first group. Only groups with a 1 are in the file, and they are there in full.

**Pictures.** Each row has 4 bytes, rows from the top. The lowest bit of the first byte is the left pixel.

**Widths.** A byte for each character. 0 means that the font does not have it.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [SerenityOS: `BitmapFont.cpp`](https://github.com/SerenityOS/serenity/blob/e9aaa75208509e77435b1ed9f1996336746cb38f/Userland/Libraries/LibGfx/Font/BitmapFont.cpp)
- [SerenityOS: `Font.h`](https://github.com/SerenityOS/serenity/blob/e9aaa75208509e77435b1ed9f1996336746cb38f/Userland/Libraries/LibGfx/Font/Font.h)
