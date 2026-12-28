---
id: battlespire-save-picture
name: "Battlespire save picture (IMAGE.RAW)"
also_known_as: ["Battlespire RAW screenshot"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["raw"]
mime_types: []
platforms: ["DOS"]
developers: ["Bethesda Softworks"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "documentation"]
---

# Battlespire save picture (IMAGE.RAW)

The small picture that the game An Elder Scrolls Legend: Battlespire (1997) stores with a saved game. It shows the view at that moment and appears in the list of saved games.

## How to recognise it

The name is `IMAGE.RAW`, beside `SAVETREE.DAT` and `SAVEVARS.DAT`. The length is always 8,000 bytes. There is no header.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Bethesda Multitool](https://github.com/slfx77/bethesda-multitool) | shows and converts the picture. Its repository has a file for Claude (`CLAUDE.md`) |
| [Open Battlespire](https://github.com/SapphireDragoness/open-battlespire) | a new engine for the game; reads and writes the picture. Its text says that it was written with the help of Claude |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Bethesda Multitool, [`BattlespireSaveImage.cs`](https://github.com/slfx77/bethesda-multitool/blob/91f0b691577a36f71be455e1bd9e4ec927d4015a/src/BethesdaMultitool/Core/Formats/Battlespire/BattlespireSaveImage.cs): the reader
- Open Battlespire, [`save.md`](https://github.com/SapphireDragoness/open-battlespire/blob/6653df9ffe402f7b491f61d2bb31b20068632ec3/docs/formats/save.md) and [`game_save.md`](https://github.com/SapphireDragoness/open-battlespire/blob/6653df9ffe402f7b491f61d2bb31b20068632ec3/docs/formats/game_save.md): the files of a saved game

## Samples

None recorded yet.

## Original software

- [The game](https://archive.org/details/msdos_Elder_Scrolls_Legend_An_-_Battlespire_1997). No saved picture is in its list of files
- [Patch 1.5](https://archive.org/details/batpat15) (1999)

None of them was opened for this page.

## Related formats

- [Bethesda BSI texture](../b/bethesda-bsi-texture.md): the textures of the same game

## Technical specification

80 × 50 pixels, two bytes each, low byte first, row by row from the top. Bits 10 to 14 are red, 5 to 9 green and 0 to 4 blue. Bit 15 isn't used.

## Open questions and notes

- The two sources agree. Bethesda Multitool's notes tell how the order of the colours was found: by comparing the pixels of a saved picture.
- The Elder Scrolls wiki (UESP) also describes the files of this game (not checked: the site refuses automated readers).

## Sources

- Date: <https://en.wikipedia.org/wiki/An_Elder_Scrolls_Legend:_Battlespire>
- [`BattlespireSaveImage.cs`](https://github.com/slfx77/bethesda-multitool/blob/91f0b691577a36f71be455e1bd9e4ec927d4015a/src/BethesdaMultitool/Core/Formats/Battlespire/BattlespireSaveImage.cs)
- [`save.md`](https://github.com/SapphireDragoness/open-battlespire/blob/6653df9ffe402f7b491f61d2bb31b20068632ec3/docs/formats/save.md)
- [`game_save.md`](https://github.com/SapphireDragoness/open-battlespire/blob/6653df9ffe402f7b491f61d2bb31b20068632ec3/docs/formats/game_save.md)
