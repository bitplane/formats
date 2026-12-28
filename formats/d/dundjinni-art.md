---
id: dundjinni-art
name: "Dundjinni art"
also_known_as: ["DJX"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["djx"]
mime_types: []
platforms: ["Windows", "Macintosh"]
developers: ["Fluid Entertainment"]
first_released: "<=2004"
date_basis: "sourced limit: news of 2004 on the maker's site"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# Dundjinni art

The pictures that come with Dundjinni, a program for drawing maps for role-playing games. Each file holds one object to place on a map, such as a trophy or a bathtub, or a token for a figure.

## How to recognise it

A file starts as XML, with `<?xml version="1.0" encoding="UTF-8"?>`. By TrID's list, from 67 files, all of them hold the names `djx-image` and `djx-prop`, a major and a minor version number, and an entry `low-1`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Dundjinni (Windows and Mac, closed) | the program itself; it saves maps as PNG, JPG and BMP |

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dundjinni-djx.trid.xml), from 67 files, with a note on what the files are
- [Dundjinni's site](https://web.archive.org/web/20051231234346/http://www.dundjinni.com/), as it was in December 2005, and its list of [features](https://web.archive.org/web/20051231234346/http://www.dundjinni.com/info/features.htm) and of [updates](https://web.archive.org/web/20051231234346/http://www.dundjinni.com/info/updates.htm)

## Samples

- The package below has 697 `.djx` files

## Original software

- [Dundjinni 1.0.7](https://archive.org/details/Dundjinni) at archive.org, with its art. It needs Java 1.4 or later

Only the read-me file and the list of files were read for this page.

## Related formats

- [PNG](../p/png.md): the format for pictures that the user adds

## Technical specification

The layout isn't known. The files in the package are from 2 KB to 9 MB long, half of them over 90 KB, so they must hold the picture itself and not only its name.

## Open questions and notes

- The user's own pictures aren't turned into `.djx`. By the read-me of version 1.0.7 they are PNG files of 200 x 200 pixels for each square of the map, in the folders of map objects.
- The package has 1,487 files with the ending `.djm`, which stand in folders of monsters.

## Sources

- Date: [updates](https://web.archive.org/web/20051231234346/http://www.dundjinni.com/info/updates.htm) of the site, which date the user's manual to 18 November 2004
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dundjinni-djx.trid.xml)
- [Dundjinni's site](https://web.archive.org/web/20051231234346/http://www.dundjinni.com/)
- [features](https://web.archive.org/web/20051231234346/http://www.dundjinni.com/info/features.htm)
