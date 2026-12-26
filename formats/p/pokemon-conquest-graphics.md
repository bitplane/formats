---
id: pokemon-conquest-graphics
name: "Pokémon Conquest graphics (GBCS, STL, LINK)"
also_known_as: ["SCBG", "GBCS", "STL"]
kinds: ["raster", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["g2dr", "all"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Tecmo Koei"]
first_released: "<=2012"
date_basis: "sourced limit: the year of the game, [Wikipedia](https://en.wikipedia.org/wiki/Pok%C3%A9mon_Conquest)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "samples"]
---

# Pokémon Conquest graphics (GBCS, STL, LINK)

Pictures of the strategy game Pokémon Conquest for the Nintendo DS: backgrounds, sprites and the archives that hold them.

## How to recognise it

- A background starts with `GBCS`. RanseiLink calls it SCBG.
- A sprite in the STL form has the bytes 77 77 77 77 at offset 4.
- An archive starts with `LINK`. Its name often ends in `.G2DR` or `.ALL`.

## Versions and variants

| Form | Contents |
|---|---|
| `GBCS` | a picture with 256 colours |
| STL | the pixels of a sprite with 256 colours. An `NCER` file tells how its parts go together |
| `LINK` | an archive. With six files in it, they are the usual sprite files of the console |
| small sprites | 32×32 pixels without a head, in two `LINK` archives |

## What opens it

| Program | What it does |
|---|---|
| [RanseiLink](https://github.com/Deijin27/RanseiLink/blob/308d9889cbd850ee776e4a0f9b46fb39c52ed73b/RanseiLink.Core/Graphics/Conquest/SCBG.cs) (C#) | editor for this game. It reads and writes backgrounds, sprites and archives |
| [Tinke](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/PSL/PSL/GBCS.cs) (Windows, C#) | shows them. The program is no longer maintained |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- RanseiLink: [`SCBG.cs`](https://github.com/Deijin27/RanseiLink/blob/308d9889cbd850ee776e4a0f9b46fb39c52ed73b/RanseiLink.Core/Graphics/Conquest/SCBG.cs) for backgrounds, [`STL.cs`](https://github.com/Deijin27/RanseiLink/blob/308d9889cbd850ee776e4a0f9b46fb39c52ed73b/RanseiLink.Core/Graphics/Conquest/STL.cs) for sprites and [`Link.cs`](https://github.com/Deijin27/RanseiLink/blob/308d9889cbd850ee776e4a0f9b46fb39c52ed73b/RanseiLink.Core/Archive/Link.cs) for the archive
- Tinke: [`GBCS.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/PSL/PSL/GBCS.cs), [`LINK.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/PSL/PSL/LINK.cs) and [`ATDTX.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/PSL/PSL/ATDTX.cs)

## Samples

None recorded yet.

## Original software

- Pokémon Conquest

## Related formats

- [Nintendo DS cells and cell animations (NCER, NANR)](../n/nintendo-ds-ncer-nanr.md): the sprite files of the console
- [Nintendo DS NCGR / NCLR / NSCR](../n/nintendo-ds-ncgr-nclr-nscr.md): the usual tiles and colours

## Technical specification

Numbers have the low byte first. Colours have 2 bytes with 5 bits each, red lowest.

**`GBCS`**: mark, width and height (2 bytes each), 256 colours, then 1 byte for each pixel.

**STL**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | length of the whole sprite |
| 4 | 4 | bytes 77 |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 4 | 1 |
| 20 | 12 | 0 |
| 32 | 512 | 256 colours |
| 544 | width × height | pixels, 1 byte each |
| after it | 96 | filler |

**Collections.** Many `GBCS` pictures or STL sprites stand one after another in one data file. A second file is the index: number of entries (4), length of the longest (4), then offset and length of each entry (4 each). Length 0 means that the entry is empty. Backgrounds are filled up to a multiple of 16 bytes.

**`LINK`**: mark, number of files, size of a block and 0 (4 bytes each), then for each file its offset in blocks and its length in bytes.

**Small sprites**: 32×32 pixels with 4 bits in rows, 512 bytes each. The left pixel is in the low half of the byte. The palette stands at 0x3340 of the file with the same number in the second archive.

## Open questions and notes

- The file doesn't tell if the pixels of a `GBCS` picture are in rows or in tiles of 8×8. RanseiLink lets the caller decide. Tinke always takes tiles.
- RanseiLink fills the end of each file in an archive with the bytes EF CD AB 89 and zero bytes, as the original archives do. It doesn't know what these four bytes are for.
- Still to find: file name endings of backgrounds and sprites

## Sources

- [Wikipedia: Pokémon Conquest](https://en.wikipedia.org/wiki/Pok%C3%A9mon_Conquest): maker and year
- [`SCBG.cs`](https://github.com/Deijin27/RanseiLink/blob/308d9889cbd850ee776e4a0f9b46fb39c52ed73b/RanseiLink.Core/Graphics/Conquest/SCBG.cs)
- [`STL.cs`](https://github.com/Deijin27/RanseiLink/blob/308d9889cbd850ee776e4a0f9b46fb39c52ed73b/RanseiLink.Core/Graphics/Conquest/STL.cs)
- [`Link.cs`](https://github.com/Deijin27/RanseiLink/blob/308d9889cbd850ee776e4a0f9b46fb39c52ed73b/RanseiLink.Core/Archive/Link.cs)
- [`GBCS.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/PSL/PSL/GBCS.cs)
- [`LINK.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/PSL/PSL/LINK.cs)
- [`ATDTX.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/PSL/PSL/ATDTX.cs)
