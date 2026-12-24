---
id: dangerous-dave-2-graphics
name: "Dangerous Dave 2 graphics (INTRO.DD2, TILES.DD2)"
also_known_as: ["Dave 2 intro", "Dave 2 tileset"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["dd2"]
mime_types: []
platforms: ["DOS"]
developers: ["id Software"]
first_released: "<=1991"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "reverse engineering"]
---

# Dangerous Dave 2 graphics (INTRO.DD2, TILES.DD2)

Two files with 16-colour graphics from the game Dangerous Dave in the Haunted Mansion, also known as Dangerous Dave 2. `INTRO.DD2` is a picture shown at the start; `TILES.DD2` has the pieces of the maps.

## How to recognise it

Neither file has a signature. They are known by name. The size of `TILES.DD2` is a multiple of 128.

## Versions and variants

| File | Holds | Compressed |
|---|---|---|
| `INTRO.DD2` | one picture of 256x64 | yes, in runs |
| `TILES.DD2` | tiles of 16x16, about 150 at most | no |

The game Shadow Knights has tiles in the same layout. The sprites and the title picture of Dave 2 are in other files and layouts.

## What opens it

Neither page of the ModdingWiki names a program for these two files.

## Documentation

- ModdingWiki: [Dave 2 Intro format](https://moddingwiki.shikadi.net/wiki/Dave_2_Intro_format), [Dave 2 Tileset format](https://moddingwiki.shikadi.net/wiki/Dave_2_Tileset_format) and [Id Software RLEW compression](https://moddingwiki.shikadi.net/wiki/Id_Software_RLEW_compression). One web search found no other description

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Dangerous Dave in Copyright Infringement graphics (EGAPICS.DD2)](../d/dangerous-dave-egapics.md): the older test game
- [id Software graphics file (EGAGRAPH)](../e/egagraph.md): id Software's later files

## Technical specification

Both files use four bit planes in the order blue, green, red, intensity, left pixel in the high bit. The four bits choose a standard EGA colour.

**`INTRO.DD2`.** Unpacked, it is 8192 bytes: the whole blue plane (64 rows of 32 bytes), then green, red and intensity. Dark blue (colour 1) means clear, so the picture needs no mask.

It is packed with id Software's RLEW. The data is read as 2-byte numbers, low byte first. A number is copied as it is, unless it is the marker. After the marker come a count and a value; the value is written that many times. The marker is usually hexadecimal `FEFE` or `ABCD`. Many games put the unpacked size in front, as 2 bytes. The page for this file doesn't say which marker it has or whether the size is there.

The RLEW page adds that Dave 2 packs some full-screen pictures with the same method on single bytes, with the marker `FE`.

**`TILES.DD2`.** No header. Each tile is 128 bytes: its own four planes of 16 rows x 2 bytes, one after another.

## Open questions and notes

- Which marker does `INTRO.DD2` use?

## Sources

- [Wikipedia: Dangerous Dave in the Haunted Mansion](https://en.wikipedia.org/wiki/Dangerous_Dave_in_the_Haunted_Mansion) (year)
- [Dave 2 Intro format](https://moddingwiki.shikadi.net/wiki/Dave_2_Intro_format)
- [Dave 2 Tileset format](https://moddingwiki.shikadi.net/wiki/Dave_2_Tileset_format)
- [Id Software RLEW compression](https://moddingwiki.shikadi.net/wiki/Id_Software_RLEW_compression)
