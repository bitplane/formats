---
id: samsung-yp-p2-theme
name: "Samsung YP-P2 theme"
also_known_as: ["UCI"]
kinds: ["document, catalogue or container"]
extensions: ["uci"]
mime_types: []
platforms: ["Samsung YP-P2"]
developers: ["Samsung"]
first_released: "<=2008"
date_basis: "sourced limit: the date of TrID's definition"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# Samsung YP-P2 theme

A look for the menus of the YP-P2, a small player for music and films with a touch screen, made by Samsung.

## How to recognise it

Starts with the letters `EUCI`. At offset 32 is the text `YP-P2`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Samsung YP-P2 | the player itself |

No program that opens or converts these files was found.

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/u/uci.trid.xml), made from 16 files
- [User's manual of the YP-P2](https://archive.org/details/manualzz-id-3432641) (2007). It tells how to choose between the menu styles Cosmos, Matrix and My Skin. It doesn't mention files with themes
- [Later manual of the YP-P2](https://archive.org/details/central-manuals-player_samsung_YPP2J-USA-ENGLISH4.0.pdf): the files are called UCI. The program EmoDio on the computer sends them to the player, and they are then found under Menu Design

## Samples

None recorded yet.

## Original software

EmoDio, the program by Samsung that sends the files to the player. The version for the YP-P2 was not found, but there is [one for the YP-R0](https://archive.org/details/setup-yp-r-0-ums-rev-4) (2009). It was not opened for this page.

## Related formats

None known.

## Technical specification

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | `EUCI` | mark |
| 32 | `YP-P2` | the player that the theme is for |

The bytes after the start aren't described anywhere that was found.

## Open questions and notes

- Find a theme. The text at offset 32 suggests that other players by Samsung used the same format

## Sources

- The date: [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/u/uci.trid.xml)
- [User's manual of the YP-P2](https://archive.org/details/manualzz-id-3432641)
