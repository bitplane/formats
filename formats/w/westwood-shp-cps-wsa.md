---
id: westwood-shp-cps-wsa
name: "Westwood SHP / CPS / WSA"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["shp", "cps", "wsa"]
mime_types: []
platforms: ["DOS", "Windows", "Amiga"]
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

# Westwood SHP / CPS / WSA

Game pictures from Westwood Studios, the maker of Dune II, The Legend of Kyrandia and Command & Conquer. SHP holds small moving figures, CPS a full screen, and WSA an animation.

## How to recognise it

None of the three has a signature. A program has to read the header and check that the sizes fit the file.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| SHP, Dune II 1.00 | 1992 | Places in the file as 2-byte numbers | [ModdingWiki](https://moddingwiki.shikadi.net/wiki/Westwood_SHP_Format_%28Dune_II%29) |
| SHP, Dune II 1.07 | not found | Places as 4-byte numbers | as above |
| SHP, Lands of Lore | not found | A Dune II file packed in a CPS file | [ModdingWiki](https://moddingwiki.shikadi.net/wiki/Westwood_CPS_Format) |
| SHP, Command & Conquer | not found | All frames have one size; a frame can store only what changed | [ModdingWiki](https://moddingwiki.shikadi.net/wiki/Westwood_SHP_Format_%28TD%29) |
| SHP, Tiberian Sun | not found | Another layout again | [ModdingWiki](https://moddingwiki.shikadi.net/wiki/Westwood_SHP_Format_%28TS%29) |
| CPS | 1992 or earlier | 256 colours on the PC, 32 on the Amiga | [ModdingWiki](https://moddingwiki.shikadi.net/wiki/Westwood_CPS_Format) |
| WSA | 1992 | Four versions: Dune II 1.00 and 1.07, Command & Conquer, Monopoly | [ModdingWiki](https://moddingwiki.shikadi.net/wiki/Westwood_WSA_Format) |

## What opens it

| Program | What it does |
|---|---|
| OpenRA | a game engine; reads the SHP files of Dune II, Command & Conquer and Red Alert |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://moddingwiki.shikadi.net/wiki/Westwood_CPS_Format>
- [ModdingWiki: Westwood WSA Format](https://moddingwiki.shikadi.net/wiki/Westwood_WSA_Format)
- [ModdingWiki: Westwood SHP Format (Dune II)](https://moddingwiki.shikadi.net/wiki/Westwood_SHP_Format_%28Dune_II%29)
- [ModdingWiki: Westwood SHP Format (TD)](https://moddingwiki.shikadi.net/wiki/Westwood_SHP_Format_%28TD%29), for Command & Conquer

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From the ModdingWiki. Numbers have the low byte first.

- **CPS**: size of the file, kind of packing (2 bytes), unpacked size (4 bytes) and size of the palette (2 bytes). The palette and the packed picture of 320 × 200 pixels follow.
- **SHP, Dune II**: the number of frames, and a list of the places where they start. Each frame has its own width and height. Runs of see-through pixels are shortened first; then the frame can be packed again with a method called LCW.
- **SHP, Command & Conquer**: a header and a list with 8 bytes for each frame. A frame is packed with LCW, or it stores only the changes from another frame.
- **WSA**: every frame stores the changes from the one before, packed with LCW.

The palette is often in a separate file of the game.

## Open questions and notes

- The date is that of Dune II, one of the first games with these files.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dune_II>
- <https://github.com/OpenRA/OpenRA/tree/bleed/OpenRA.Mods.Cnc/SpriteLoaders>
