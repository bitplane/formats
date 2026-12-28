---
id: alien-breed-pc-pictures
name: "Alien Breed pictures for DOS (256, VHF, EHF)"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["256", "vhf", "ehf"]
mime_types: []
platforms: ["DOS"]
developers: ["Team17", "A.V.M."]
first_released: "<=1993"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date"]
---

# Alien Breed pictures for DOS (256, VHF, EHF)

The pictures of the DOS version of the shooting game Alien Breed. Every file is one 320x200 picture: a sheet of map tiles, a title screen or a sheet of sprites. Two of the three kinds are compressed.

## How to recognise it

| Extension | Size or first bytes |
|---|---|
| `.256` | always 64,768 bytes, no signature |
| `.vhf` | starts with `00 FD 00 00` (64,768, the unpacked length) |
| `.ehf` | starts with `00 7D 00 00` (32,000, the unpacked length) |

## Versions and variants

| Extension | Folder or use | Colours | Compressed |
|---|---|---|---|
| `.256` | tile sheets in `LBMS` | 256, in the file | no |
| `.vhf` | title, logos, panels, the ending | 256, in the file | yes |
| `.ehf` | players, aliens, bosses, weapons | 16, not in the file | yes |

The Amiga game uses other formats.

## What opens it

| Program | What it does |
|---|---|
| [re-alienbreed](https://github.com/VorticonCmdr/re-alienbreed) (open source, runs in a web browser) | shows and exports the pictures, and plays the game; needs the files of the original |

The tool was made with the help of AI: its commits name Claude as co-author. Its author's notes say that all 47 picture files of the game were read with it.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Nothing from the makers was found, and one search found no other reader. The descriptions and the reader have the same author:

- [ModdingWiki: 256](https://moddingwiki.shikadi.net/wiki/Alien_Breed_256_Format), [VHF](https://moddingwiki.shikadi.net/wiki/Alien_Breed_VHF_Format), [EHF](https://moddingwiki.shikadi.net/wiki/Alien_Breed_EHF_Format)
- [re-alienbreed: `lzhuf.md`](https://github.com/VorticonCmdr/re-alienbreed/blob/f773aad536a2c75631d4a8a5f4baf78521d2adfa/docs/lzhuf.md): the compression
- [re-alienbreed: `sprites.js`](https://github.com/VorticonCmdr/re-alienbreed/blob/f773aad536a2c75631d4a8a5f4baf78521d2adfa/src/game/sprites.js): how the game cuts sprites out of the sheets

## Samples

- `ALIENDEM.zip`, the [demonstration](https://archive.org/details/ALIENDEM_zip): 8 `.EHF`, 12 `.VHF` and, in the folder `LBMS`, 3 `.256` files

## Original software

- [Demonstration](https://archive.org/details/ALIENDEM_zip) (October 1993)
- [Image of the floppy disk](https://archive.org/details/000708-AlienBreed) of the game

None of them was opened for this page.

## Related formats

None known.

## Technical specification

**The picture in `.256` and unpacked `.vhf` files:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 64,000 | 320x200 pixels, a byte each, rows from the top |
| 64,000 | 768 | 256 colours: red, green, blue, 0 to 63 |

The tile sheets are cut into squares of 16x16, 20 in a row.

**An unpacked `.ehf` file** is 32,000 bytes: four bit planes of 8,000 bytes, one after another, the lowest bit of the colour first. Each plane has 200 rows of 40 bytes, with the left pixel in the high bit.

**Compression.** `.vhf` and `.ehf` files start with the unpacked length in 4 bytes, low byte first. The rest is a stream in the style of Haruyasu Yoshizaki's LZHUF: matches in a window of 4,096 bytes plus Huffman codes that adapt while they are read.

| Setting | Value |
|---|---|
| Window at the start | filled with spaces (`20`), first write at 4,036 |
| Codes | 314: 0 to 255 are bytes, 256 to 313 are matches of 3 to 60 bytes |
| Distance | upper 6 bits from LZHUF's fixed table, then 6 plain bits; 0 is the byte just before |
| The fixed table | the values 0 to 63 have codes of 3 bits (1 value), 4 (3), 5 (8), 6 (12), 7 (24) and 8 bits (16), given out in rising order from 0 |
| Bits | high bit first |
| The code tree is rebuilt | when its total reaches 32,768 |

There is no end mark; the unpacked length decides.

**Sprites.** The rectangles are in the game's program, not in the sheets: a table with 16 bytes for each frame (left, top, width divided by 4, height, two offsets for the position, which sheet, which group of 16 colours). Colour 0 is clear.

## Open questions and notes

- Which 16 colours belong to an `.ehf` sheet is not stored in it.

## Sources

- [ModdingWiki: Alien Breed](https://moddingwiki.shikadi.net/wiki/Alien_Breed) (year and makers)
- [ModdingWiki: 256](https://moddingwiki.shikadi.net/wiki/Alien_Breed_256_Format)
- [VHF](https://moddingwiki.shikadi.net/wiki/Alien_Breed_VHF_Format)
- [EHF](https://moddingwiki.shikadi.net/wiki/Alien_Breed_EHF_Format)
- [re-alienbreed: `lzhuf.md`](https://github.com/VorticonCmdr/re-alienbreed/blob/f773aad536a2c75631d4a8a5f4baf78521d2adfa/docs/lzhuf.md)
- [re-alienbreed: `sprites.js`](https://github.com/VorticonCmdr/re-alienbreed/blob/f773aad536a2c75631d4a8a5f4baf78521d2adfa/src/game/sprites.js)
