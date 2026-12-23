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

## Open questions and notes

- The date is that of Dune II, one of the first games with these files.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dune_II>
- <https://github.com/OpenRA/OpenRA/tree/bleed/OpenRA.Mods.Cnc/SpriteLoaders>
