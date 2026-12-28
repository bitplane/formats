---
id: headstrong-fabtex
name: "FABTEX texture (Pokémon Art Academy)"
also_known_as: ["FBRC"]
kinds: ["texture"]
extensions: ["fabtex"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Headstrong Games"]
first_released: "<=2014"
date_basis: "sourced limit: the year of the game"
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

# FABTEX texture (Pokémon Art Academy)

The textures of Pokémon Art Academy on the Nintendo 3DS. It is a CTPK file wrapped in the tree of blocks that the maker uses for all its files.

## How to recognise it

Begins with the text `FBRC`. At offset 8 comes the text `TXTR`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/HeadstrongGames/plugin_headstrong_games/Images/Fabtex.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Fabtex.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/HeadstrongGames/plugin_headstrong_games/Images/Fabtex.cs) and the blocks in [`FabSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/HeadstrongGames/plugin_headstrong_games/Archives/FabSupport.cs): the only reader found

## Samples

None recorded yet.

## Original software

- [Pokémon Art Academy, European release](https://archive.org/details/pokemon-art-academy-europe-en-fr-de-es-it), Nintendo 3DS, 2014 (ZIP)

It was not opened for this page.

## Related formats

- [Nintendo 3DS CTPK](../n/nintendo-3ds-ctpk.md): the file inside

## Technical specification

A block begins with a name of 4 letters and the size of what follows (4 bytes, high byte first). A block of odd size is filled up with one byte. Blocks that hold others, such as `FBRC` and `LIST`, have a second name of 4 letters after the size, which the size counts.

A texture is a block `FBRC` with the second name `TXTR`. It holds three blocks. The one named `PDAT` has the complete CTPK file as its data.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia, Pokémon Art Academy](https://en.wikipedia.org/wiki/Pok%C3%A9mon_Art_Academy): the game came out in 2014
- [Kuriimu2, `Fabtex.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/HeadstrongGames/plugin_headstrong_games/Images/Fabtex.cs)
- [`FabSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/HeadstrongGames/plugin_headstrong_games/Archives/FabSupport.cs)
