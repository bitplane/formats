---
id: homebrew-gateworld-sprite
name: "HomeBrew / Gateworld sprite"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["hsk"]
mime_types: []
platforms: ["DOS"]
developers: ["HomeBrew Software"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["reverse engineering"]
---

# HomeBrew / Gateworld sprite

The moving figures of the DOS game GateWorld. Each file has the pictures of one figure. The game is by HomeBrew Software.

## How to recognise it

Begins with `HomeBrew Sprite File` and the byte `1A`.

## Versions and variants

A few sprites in the first version of the game, such as PIERCER3 and SCORE, have another layout, which is not known.

## What opens it

No open reader was found.

## Documentation

- [ModdingWiki: HomeBrew Sprite File Format](https://moddingwiki.shikadi.net/wiki/HomeBrew_Sprite_File_Format)

## Samples

- [G.O.R.G.](https://archive.org/details/gorg_cd_rom), spring of 1994: [`BLEH.HSK`](https://archive.org/download/gorg_cd_rom/GORG%20CD-ROM.iso/GORG/ACTORS/BLEH.HSK) (81 bytes), [`ROBTSHOT.HSK`](https://archive.org/download/gorg_cd_rom/GORG%20CD-ROM.iso/GORG/ACTORS/ROBTSHOT.HSK) (226 bytes), [`COINSTAR.HSK`](https://archive.org/download/gorg_cd_rom/GORG%20CD-ROM.iso/GORG/ACTORS/COINSTAR.HSK) (290 bytes), [`MAPMARKR.HSK`](https://archive.org/download/gorg_cd_rom/GORG%20CD-ROM.iso/GORG/ACTORS/MAPMARKR.HSK) (441 bytes)

## Original software

- [GateWorld: The Home Planet](https://archive.org/details/gateworld-the-home-planet) (1993), DOS game, archive.org; only reads the format
- [G.O.R.G.](https://archive.org/details/gorg_cd_rom), a later version of the game on CD by Microforum, with files of 1994, for DOS

## Related formats

- [HomeBrew / Gateworld icon](../h/homebrew-gateworld-icon.md): the tiles of the levels
- [HomeBrew / Gateworld picture](../h/homebrew-gateworld-picture.md)
- [HomeBrew / Gateworld palette](../h/homebrew-gateworld-palette.md)

## Technical specification

From ModdingWiki. The low byte comes first. The header has 64 bytes, with the number of pictures at offset 34. Part of the header is not understood.

Each picture begins with eight 16-bit numbers: the place of the pixels inside the sprite (x, y), the left, right, top and bottom of the box used for collisions, and the width and height of the pixels. Then comes one byte per pixel. Colour 255 is transparent.

## Open questions and notes

None recorded yet.

## Sources

- Date: [archive.org: GateWorld](https://archive.org/details/gateworld-the-home-planet)
- <https://moddingwiki.shikadi.net/wiki/HomeBrew_Sprite_File_Format>
- <https://moddingwiki.shikadi.net/wiki/Gateworld>
