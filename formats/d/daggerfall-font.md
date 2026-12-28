---
id: daggerfall-font
name: "Daggerfall font (FNT)"
also_known_as: ["FONT0000.FNT"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["DOS"]
developers: ["Bethesda Softworks"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Daggerfall font (FNT)

The one-colour bitmap fonts of the game The Elder Scrolls II: Daggerfall, `FONT0000.FNT` to `FONT0004.FNT`. Each has 240 letters of at most 16 × 16 pixels.

## How to recognise it

There is no signature. The names start with `FONT000`. With the layout below a file has 8,644 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Daggerfall Unity](https://github.com/Interkarma/daggerfall-unity) (C#, open source) | a new engine for the game; reads the fonts and draws with them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Daggerfall Unity, [`FntFile.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/FntFile.cs): the layout; [`DaggerfallFont.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/Game/UserInterface/DaggerfallFont.cs): which letter is which

One search in code found lists of files and new copies of this engine, but no independent reader.

## Samples

- [Daggerfall](https://archive.org/details/1996_10_10_Daggerfall): `DAGGER/ARENA2/FONT0000.FNT` to `FONT0004.FNT` of September 1996 (not opened)

## Original software

- [Daggerfall](https://archive.org/details/1996_10_10_Daggerfall), Bethesda Softworks, the CD, with files of September 1996, for DOS
- [Daggerfall 1.0.165](https://archive.org/details/the-elder-scrolls-chapter-ii-daggerfall-us-1996-dos-1.0.165), the American CD, for DOS

None of them was opened for this page.

## Related formats

- [IMG picture (The Elder Scrolls)](../e/elder-scrolls-img.md): the pictures of the game
- [Arena font (FONT_x.DAT)](../a/arena-font.md): the fonts of the game before it, stored in another way

## Technical specification

Numbers have two bytes, low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width of the letters |
| 2 | 2 | height of the letters |
| 4 | 960 | 240 entries: place of the letter's data (2), width of this letter in pixels (2) |
| 964 | 7,680 | 240 letters of 32 bytes |

A letter is 16 rows of 16 bits, from top to bottom. The highest bit of each number is the left pixel, and a 1 is a pixel of the letter. The first letter is number 33, the exclamation mark.

## Open questions and notes

- The engine's notes call `FONT0004` unused.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Elder_Scrolls_II:_Daggerfall>
- [`FntFile.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/API/FntFile.cs)
- [`DaggerfallFont.cs`](https://github.com/Interkarma/daggerfall-unity/blob/509126a07fef1810df23238afc29442627b01064/Assets/Scripts/Game/UserInterface/DaggerfallFont.cs)
