---
id: virtual-skipper-skin
name: "Virtual Skipper skin"
also_known_as: []
kinds: ["texture", "game graphics, sprite or bitmap font"]
extensions: ["zip"]
mime_types: []
platforms: ["Windows"]
developers: ["Nadeo"]
first_released: "<=2003"
date_basis: "sourced limit: the date of TrID's definition"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "viewer or converter"
status: researched
needs: ["samples"]
---

# Virtual Skipper skin

The paint of a sailing boat in the games of the Virtual Skipper series. A skin is a ZIP archive with a few pictures that have fixed names.

## How to recognise it

A ZIP archive, so it starts with `PK`. The names of the files in it tell it from other archives: `Coque.dds`, `Skipper.dds`, `Spi.dds`, `Voiles.dds` and `Icon.dds`.

## Versions and variants

Version 5 keeps the skins of one class of boats in the folder `GameData/Skins/Acc`. Whether the names of the pictures are the same in all games of the series isn't known.

## What opens it

| Program | What it does |
|---|---|
| Virtual Skipper (Windows) | the game itself |
| any program for ZIP archives | takes out the pictures |
| programs that read [DDS](../d/directdraw-surface.md) | show and change them |

None of the programs was run for this page.

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/v/vsk-skin.trid.xml), made from 17 files
- [Downloads of the Major League Sailing](https://sites.google.com/view/major-league-sailing/downloads): how to change the skins of the game, with the folder they are in

## Samples

- The [same page](https://sites.google.com/view/major-league-sailing/downloads) offers the original skins, inside installers

## Original software

- [Virtual Skipper 5: 32nd America's Cup](https://archive.org/details/virtual-skipper-5-32nd-americas-cup) (2007) for Windows, an image of the disc. It was not unpacked for this page

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md)

## Technical specification

The archive holds pictures in the DDS format. The names are French:

| File | Picture |
|---|---|
| `Coque.dds` | the hull |
| `Skipper.dds` | the skipper |
| `Spi.dds` | the spinnaker, the large sail at the front |
| `Voiles.dds` | the sails |
| `Icon.dds` | the small picture for the choice in the menu |

What each picture shows is taken from its name, no skin was opened.

## Open questions and notes

- Open a skin and write down the sizes of the pictures

## Sources

- The date: [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/v/vsk-skin.trid.xml)
- [Downloads of the Major League Sailing](https://sites.google.com/view/major-league-sailing/downloads)
