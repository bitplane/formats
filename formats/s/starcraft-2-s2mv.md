---
id: starcraft-2-s2mv
name: "StarCraft II map file (S2MV)"
also_known_as: ["StarCraft 2 Map Preview"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["s2mv"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Blizzard Entertainment"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "specification"]
---

# StarCraft II map file (S2MV)

Files that Blizzard's games keep in their cache for a map. The sources do not agree on what they hold. The Python library sc2reader takes them for the picture of the map. A tool for Heroes of the Storm finds JSON text in them, with the title of the map and the mods it is built on.

## How to recognise it

The extension is `.s2mv`. No source gives the first bytes. In Heroes of the Storm the files are JSON.

## Versions and variants

sc2reader says of the files named in a game summary that some seem to be encoded bytes and others the preview pictures that authors may add to their maps.

## What opens it

| Program | What it does |
|---|---|
| [sc2reader](https://github.com/ggtracker/sc2reader/blob/b1254a2c5051fcf4dd84b917c0769a7d95729edf/sc2reader/resources.py) | gives the address of the `.s2mv` file of a map; does not decode it |
| [heroes-assets](https://github.com/myrddraall/heroes-assets/blob/d278854dbbb7a3704d72ebd376093e6e01474a63/tools/lib/map-ui.ts) | takes the names of the mods from the files of Heroes of the Storm; no picture |

## Documentation

- [sc2reader: `resources.py`](https://github.com/ggtracker/sc2reader/blob/b1254a2c5051fcf4dd84b917c0769a7d95729edf/sc2reader/resources.py): the link from a map header to its picture
- [heroes-assets: README](https://github.com/myrddraall/heroes-assets/blob/d278854dbbb7a3704d72ebd376093e6e01474a63/README.md): the other use of the files

## Samples

None recorded yet.

## Original software

- [StarCraft II demo](https://archive.org/details/starcraft-ii-demo-1-0-0-17164) (Windows and macOS, December 2010)
- [StarCraft II: Wings of Liberty](https://archive.org/details/starcraft-ii-pc) (2010), the DVD

None of them was opened for this page. The game fetches `.s2mv` files from the servers of the maker, so the discs may hold none.

## Related formats

- [Blizzard M3 model](../s/starcraft-2-m3.md): the models of the game

## Technical specification

No full description was found. By heroes-assets, a file of Heroes of the Storm is JSON with the title of the map and the names of its mods.

## Open questions and notes

- Whether any `.s2mv` file is a plain picture, and in which format, needs a look at real files.

## Sources

- Date: no source
- [sc2reader: `resources.py`](https://github.com/ggtracker/sc2reader/blob/b1254a2c5051fcf4dd84b917c0769a7d95729edf/sc2reader/resources.py)
- [heroes-assets: README](https://github.com/myrddraall/heroes-assets/blob/d278854dbbb7a3704d72ebd376093e6e01474a63/README.md)
- [heroes-assets: `map-ui.ts`](https://github.com/myrddraall/heroes-assets/blob/d278854dbbb7a3704d72ebd376093e6e01474a63/tools/lib/map-ui.ts)
