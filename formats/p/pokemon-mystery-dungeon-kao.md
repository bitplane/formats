---
id: pokemon-mystery-dungeon-kao
name: "Pokémon Mystery Dungeon portraits"
also_known_as: ["KAO", "kaomado"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["kao"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Chunsoft"]
first_released: "<=2007"
date_basis: "sourced limit: release of Explorers of Time and Explorers of Darkness in Japan"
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

# Pokémon Mystery Dungeon portraits

All the faces of the characters that are shown next to their words in the Pokémon Mystery Dungeon games for the Nintendo DS. Each face is a picture of 40 by 40 pixels with 16 colours.

## How to recognise it

No mark. The first 160 bytes are zero. The name in the game is `/FONT/kaomado.kao`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SkyTemple Files](https://github.com/SkyTemple/skytemple-files) | an open library (Python); reads, changes and writes the portraits |

## Documentation

- [SkyTemple Files, `README.rst`](https://github.com/SkyTemple/skytemple-files/blob/6b5a243c9c68a9d4487e853b238e813a92bd927a/skytemple_files/graphics/kao/README.rst): full description
- [Project Pokémon: Kaomado.kao file format](https://projectpokemon.org/docs/mystery-dungeon-nds/kaomadokao-file-format-r54/): the description on which it is based; not opened for this page

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

After the 160 zero bytes comes a table. It has 40 numbers of 32 bits for each character, the low byte first. Each number is the place of a portrait. A negative number means that there is none.

| Bytes in a portrait | Meaning |
|---|---|
| 48 | 16 colours with a byte each for red, green and blue; the first is see-through |
| the rest | the picture, packed in an AT container |

Unpacked, the picture has 800 bytes, 4 bits for each pixel. It is made of 25 tiles of 8 by 8 pixels, five in a row.

## Open questions and notes

Lists of file extensions call it a font, probably because of the folder `FONT` in which it lies. It has no letters.

## Sources

- Date: <https://en.wikipedia.org/wiki/Pok%C3%A9mon_Mystery_Dungeon:_Explorers_of_Time_and_Explorers_of_Darkness>
- [SkyTemple Files, `README.rst`](https://github.com/SkyTemple/skytemple-files/blob/6b5a243c9c68a9d4487e853b238e813a92bd927a/skytemple_files/graphics/kao/README.rst)
