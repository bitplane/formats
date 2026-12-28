---
id: homebrew-gateworld-palette
name: "HomeBrew / Gateworld palette"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["hpa"]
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
  dexvert: ["homeBrewPalette"]
opened_by: "nothing found"
status: researched
needs: ["specification"]
---

# HomeBrew / Gateworld palette

The colours for the levels of the DOS game GateWorld, by HomeBrew Software.

## How to recognise it

Begins with `HomeBrew Palette File` and the byte `1A` (TrID, from 3 files).

## Versions and variants

The first version of the game has one palette for each world. The CD version has one for each level.

## What opens it

No open reader was found.

## Documentation

- [ModdingWiki: Gateworld](https://moddingwiki.shikadi.net/wiki/Gateworld): says what the file is, with no full layout

## Samples

- [G.O.R.G.](https://archive.org/details/gorg_cd_rom), spring of 1994: [`LEVEL100.HPA`](https://archive.org/download/gorg_cd_rom/GORG%20CD-ROM.iso/GORG/LEVELS/LEVEL100.HPA) (832 bytes), [`LEVEL101.HPA`](https://archive.org/download/gorg_cd_rom/GORG%20CD-ROM.iso/GORG/LEVELS/LEVEL101.HPA) (832 bytes), [`LEVEL102.HPA`](https://archive.org/download/gorg_cd_rom/GORG%20CD-ROM.iso/GORG/LEVELS/LEVEL102.HPA) (832 bytes)
- [GateWorld 2.01](https://archive.org/details/gateworld_the_home_planet_episode_1), 1993: [`GTWRLD1.HPA`](https://archive.org/download/gateworld_the_home_planet_episode_1/gateworld201.zip/GTWRLD1.HPA) (832 bytes)

## Original software

- [GateWorld: The Home Planet](https://archive.org/details/gateworld-the-home-planet) (1993), DOS game, archive.org; only reads the format
- [G.O.R.G.](https://archive.org/details/gorg_cd_rom), a later version of the game on CD by Microforum, with files of 1994, for DOS

## Related formats

- [HomeBrew / Gateworld icon](../h/homebrew-gateworld-icon.md): the tiles of the levels
- [HomeBrew / Gateworld picture](../h/homebrew-gateworld-picture.md)

## Technical specification

ModdingWiki calls it a VGA palette with 6 bits per colour part and a text header. The size of the header is not given.

## Open questions and notes

None recorded yet.

## Sources

- Date: [archive.org: GateWorld](https://archive.org/details/gateworld-the-home-planet)
- <https://moddingwiki.shikadi.net/wiki/VGA_Palette>
- <https://moddingwiki.shikadi.net/wiki/Gateworld>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (HomeBrew Palette)
- [dexvert's list of formats it cannot open](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/UNSUPPORTED.md)
