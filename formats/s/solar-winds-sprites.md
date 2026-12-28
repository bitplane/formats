---
id: solar-winds-sprites
name: "Solar Winds sprites"
also_known_as: ["bh_expl.dat"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation"]
extensions: ["dat"]
mime_types: []
platforms: ["DOS"]
developers: ["Stone Interactive Media"]
first_released: "<=1993"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "specification"]
---

# Solar Winds sprites

The frames of an explosion in Solar Winds, a DOS game from 1993 about space travel. One file is known to use the format: `bh_expl.dat`, shown when the player's ship is destroyed. The game's other pictures seem to be scrambled or packed, and nobody has described them.

## How to recognise it

No signature. The file starts with the width and height of the first frame, a byte each.

## Versions and variants

None recorded.

## What opens it

ModdingWiki has a short program in FreeBASIC that shows the frames. No ready tool was found.

## Documentation

- [ModdingWiki: Solar Winds Sprites](https://moddingwiki.shikadi.net/wiki/Solar_Winds_Sprites)

## Samples

- `BH_EXPL.DAT` (12,339 bytes) in the folders `solar1` and `solar2` of [both games](https://archive.org/details/msdos_Solar_Winds_-_Galaxy_1993)

## Original software

Solar Winds: The Escape and Solar Winds: Galaxy, published by Epic MegaGames. RGB Classic Games has a [page about the first](https://www.classicdosgames.com/game/Solar_Winds.html).
- [Both games](https://archive.org/details/msdos_Solar_Winds_-_Galaxy_1993)
- [The Escape, shareware](https://archive.org/details/SolarWindsTheEscape), files of 1 March 1993

None of them was opened for this page.

## Related formats

None known.

## Technical specification

The file is a row of frames, up to the end of the file. There is no count.

| Size | Meaning |
|---|---|
| 1 | width |
| 1 | height |
| width × height | the pixels, a byte each, row by row |

The palette is in another file. `bh_mp1.dat` starts with one: 256 colours of three bytes, 0 to 63.

## Open questions and notes

- One search found no other description.

## Sources

- Date: [RGB Classic Games](https://www.classicdosgames.com/game/Solar_Winds.html)
- [ModdingWiki: Solar Winds Sprites](https://moddingwiki.shikadi.net/wiki/Solar_Winds_Sprites)
