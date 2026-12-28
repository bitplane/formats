---
id: westwood-wsa
name: "Westwood WSA"
also_known_as: ["Westwood Studios Animation"]
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["wsa"]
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
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# Westwood WSA

Animations from games by Westwood Studios, such as Dune II, The Legend of Kyrandia and Command & Conquer. The letters stand for "Westwood Studios Animation".

## How to recognise it

There is no signature. A program can try the header of each version and see whether the last place in the list fits the size of the file.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| Dune II 1.00 | No palette in the file | [ModdingWiki](https://moddingwiki.shikadi.net/wiki/Westwood_WSA_Format) |
| Dune II 1.07 | Can have a palette | as above |
| Command & Conquer | Adds a place on the screen for the picture | as above |
| Monopoly | A larger number for the unpacked size, and a palette with 8 bits per colour | as above |

## What opens it

The games play the files. No open reader was found.

## Documentation

- [ModdingWiki: Westwood WSA Format](https://moddingwiki.shikadi.net/wiki/Westwood_WSA_Format)

## Samples

None found yet.

## Original software

- [Dune II 1.07](https://archive.org/details/dune-ii-1.07) (1992) for DOS
- [Demo of Dune II](https://archive.org/details/DuneIiTheBuildingOfADynastyDemo) (1992) for DOS

None of them was opened for this page. Their lists of contents show `.PAK` archives but no single `.wsa` file.

## Related formats

- [Westwood SHP](../w/westwood-shp.md): small moving figures
- [Westwood CPS](../w/westwood-cps.md): full screens

## Technical specification

From the ModdingWiki. Numbers have the low byte first. The Command & Conquer version starts with 2 bytes each for the number of frames, the place across and down, the width, the height, the size of the memory needed and the options. Bit 1 of the options says that there is a palette. A list follows with 4 bytes for the start of each frame, and two more; then comes the palette of 768 bytes, if any, and the frames.

Every frame stores the changes from the one before, packed again with LCW, Westwood's own method. If the first place in the list is 0, the film goes on from the last picture of another file.

## Open questions and notes

- The date is that of Dune II and The Legend of Kyrandia, the oldest games that the ModdingWiki names.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Legend_of_Kyrandia>
- [ModdingWiki: Westwood WSA Format](https://moddingwiki.shikadi.net/wiki/Westwood_WSA_Format)
