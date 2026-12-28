---
id: kreed-font
name: "Kreed font"
also_known_as: ["KFN"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["kfn"]
mime_types: []
platforms: ["Windows"]
developers: ["Burut"]
first_released: "2003"
date_basis: "sourced: the year of the game"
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

# Kreed font

The letters shown on the screen in Kreed, a shooting game for Windows.

## How to recognise it

Starts with the text `!!KreedFont` and three zero bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Kreed (Windows) | the game itself |

No program that opens or converts the fonts was found.

## Documentation

No description of the bytes was found. The one below is on other files of the same game.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/k/kfn-kreed.trid.xml), made from 16 files
- [File formats of the X-Tend engine](https://github.com/AlexKimov/xtend-engine-file-formats) by Alex Kimov, in Russian. It covers `.pak`, `.skn` and `.san`, not the fonts

## Samples

None recorded yet.

## Original software

- [Kreed: Battle for Savitar](https://archive.org/details/kreed_202410) for Windows, in Russian. The package was not unpacked for this page.
- [Kreed](https://archive.org/details/kreed_202508), an image of the disc. It was not unpacked for this page.
- [Doupě 13](https://archive.org/details/doupe13dvd) (January 2006), the DVD of a Czech magazine, with the full game. It was not unpacked for this page.

## Related formats

- [Kreed model (SKN)](../k/kreed-skn.md): the figures of the same game

## Technical specification

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | `!!KreedFont`, `00 00 00` | mark |

The bytes after the start aren't described anywhere that was found.

## Open questions and notes

- The `.pak` files of the game aren't packed, by the description above. So the fonts can be taken out of them

## Sources

- The date: the [README](https://github.com/AlexKimov/xtend-engine-file-formats) of the X-Tend description, which gives 2003 for Kreed and 2004 for Kreed: Battle for Savitar
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/k/kfn-kreed.trid.xml)
- [File formats of the X-Tend engine](https://github.com/AlexKimov/xtend-engine-file-formats)
