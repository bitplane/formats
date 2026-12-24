---
id: westwood-shp
name: "Westwood SHP"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["shp"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Westwood Studios"]
first_released: "1992"
date_basis: "estimate, with a sourced limit of <=1992"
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

# Westwood SHP

Sets of small moving figures in games by Westwood Studios, such as Dune II, the second and third Legend of Kyrandia, and Command & Conquer. The name stands for several layouts, one after the other.

## How to recognise it

There is no signature. A program has to read the header and check that the sizes fit the file. Files of Tiberian Sun begin with two zero bytes, says the ModdingWiki.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Dune II 1.00 | 1992 | Places in the file as 2-byte numbers | [ModdingWiki](https://moddingwiki.shikadi.net/wiki/Westwood_SHP_Format_%28Dune_II%29) |
| Dune II 1.07 | not found | Places as 4-byte numbers | as above |
| Lands of Lore | not found | A Dune II file packed in a [CPS](../w/westwood-cps.md) file | [ModdingWiki](https://moddingwiki.shikadi.net/wiki/Westwood_CPS_Format) |
| Command & Conquer | not found | All frames have one size; a frame can store only what changed | [ModdingWiki](https://moddingwiki.shikadi.net/wiki/Westwood_SHP_Format_%28TD%29) |
| Tiberian Sun | not found | Another layout again | [ModdingWiki](https://moddingwiki.shikadi.net/wiki/Westwood_SHP_Format_%28TS%29) |

## What opens it

| Program | What it does |
|---|---|
| OpenRA | a game engine; reads the SHP files of Dune II, Command & Conquer and Red Alert |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: Westwood SHP Format (Dune II)](https://moddingwiki.shikadi.net/wiki/Westwood_SHP_Format_%28Dune_II%29)
- [ModdingWiki: Westwood SHP Format (TD)](https://moddingwiki.shikadi.net/wiki/Westwood_SHP_Format_%28TD%29), for Command & Conquer
- [ModdingWiki: Westwood SHP Format (TS)](https://moddingwiki.shikadi.net/wiki/Westwood_SHP_Format_%28TS%29), for Tiberian Sun and Red Alert 2

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Westwood CPS](../w/westwood-cps.md): full screens from the same games
- [Westwood WSA](../w/westwood-wsa.md): animations from the same games

## Technical specification

From the ModdingWiki. Numbers have the low byte first.

- **Dune II**: the number of frames, and a list of the places where they start. Each frame has its own width and height. Runs of see-through pixels are shortened first; then the frame can be packed again with a method called LCW.
- **Command & Conquer**: a header of 14 bytes with the number of frames, their width and their height, and a list with 8 bytes for each frame. A frame is packed with LCW, or it stores only the changes from another frame.
- **Tiberian Sun**: a header of 8 bytes: zero, width, height and number of frames, each 2 bytes. Only the see-through parts are packed.

The palette is in a separate file of the game.

### Dune II

The list begins at byte 2 and has one entry more than there are frames; the last is the end of the file. In 1.00 the places count from the start of the file, in 1.07 from the start of the list. If bytes 4 and 5 are both zero, the numbers have 4 bytes. A frame begins with:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | flags: 1 table of colours, 2 not packed with LCW, 4 the table has its own size |
| 2 | 1 | height |
| 3 | 2 | width |
| 5 | 1 | height again |
| 6 | 2 | size of the frame with this header |
| 8 | 2 | size of the data after LCW is undone |
| 10 | 1 | number of colours in the table, only with flag 4; otherwise 16 |
| then | varies | the table, only with flag 1 |

Undo LCW first; it is described under [CPS](../w/westwood-cps.md). Then, row by row, a 0 byte is followed by the number of zeros it stands for, with nothing added. Other bytes stand for themselves. With a table, each pixel is a place in it.

### Command & Conquer

The header has the number of frames, x, y, width, height and the size of the largest buffer, 2 bytes each, then 2 bytes of flags. Flag 1 means a palette of 768 bytes after the list. The list has two entries more than there are frames. An entry has a place in the file (3 bytes), a kind (1 byte), a reference (3 bytes) and the kind of the reference (1 byte):

| Kind (hex) | Frame |
|---|---|
| 80 | packed with LCW |
| 40 | changes from the frame whose data is at the place in the reference |
| 20 | changes from the frame just before; the reference is the number of the frame where the chain begins |

Changes are combined with the older frame by XOR. The codes, from [ModdingWiki](https://moddingwiki.shikadi.net/wiki/Westwood_XOR_Delta) (2-byte numbers have the low byte first):

| First byte (hex) | Meaning |
|---|---|
| 01 to 7F | XOR with that many bytes, which follow |
| 00 | a 1-byte count and a value: XOR that many bytes with the value |
| 81 to FF | skip the lower 7 bits |
| 80, then a 2-byte number from 1 to 7FFF | skip that many |
| 80, then 8000 to BFFF | XOR with (number − 8000) bytes, which follow |
| 80, then C000 to FFFF | a value follows: XOR (number − C000) bytes with it |
| 80, then 0 | end |

### Tiberian Sun

After the header each frame has 24 bytes: x, y, width and height (2 bytes each), flags (4 bytes: 1 has see-through parts, 2 packed), a colour for the map (4 bytes), a zero (4 bytes) and the place of the data in the file (4 bytes, or 0 if there is none). In a packed frame each row begins with its size, 2 bytes, which counts these 2 bytes too. Then zeros are written as in Dune II.

## Open questions and notes

- The date is that of Dune II, one of the first games with these files.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dune_II>
- <https://github.com/OpenRA/OpenRA/tree/bleed/OpenRA.Mods.Cnc/SpriteLoaders>
