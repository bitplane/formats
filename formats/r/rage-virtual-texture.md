---
id: rage-virtual-texture
name: "Virtual textures of Rage (.pages)"
also_known_as: ["megatexture", "id Tech 5 pages"]
kinds: ["texture"]
extensions: ["pages", "page", "vmtr"]
mime_types: []
platforms: ["Windows"]
developers: ["id Software"]
first_released: "<=2011"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification", "platform"]
---

# Virtual textures of Rage (.pages)

The textures of the maps in the game Rage. id Software calls them megatextures. They have the pictures of everything in a map that does not move. Things that move, such as weapons and hands, have their textures in a `.vmtr` file, for Virtual Material.

## How to recognise it

In TrID's two sample files the first bytes are `04 99 33 77`, and `55 55` stands at offset 16.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Rage and the Rage Tool Kit | the tool kit builds the files from TGA pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Welcome to the Rage Tool Kit](https://icculus.org/~marco/notmine/id-dev/rage-toolkit), id Software: what is in which file
- [TrID's list](https://mark0.net/soft-trid-deflist-p.html)

## Samples

None recorded yet.

## Original software

[Rage, Anarchy Edition](https://archive.org/details/rage-anarchy-edition-games-for-windows-2011-id-software-zenimax-bethesda-3-dvd-set) (2011) for Windows, three DVDs. They were not opened for this page.

## Related formats

- [MegaTexture (.mega)](../d/doom-3-megatexture.md): the older form of the same idea

## Technical specification

No layout was found. The tool kit's text calls the files `.page`, TrID has `.pages`. They lie in the folder `virtualtextures`. A map with open ground has a second file for the ground.

## Open questions and notes

None recorded yet.

## Sources

- [Welcome to the Rage Tool Kit](https://icculus.org/~marco/notmine/id-dev/rage-toolkit)
- [TrID's list](https://mark0.net/soft-trid-deflist-p.html)
