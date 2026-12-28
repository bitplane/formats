---
id: fractal-mapper-map
name: "Fractal Mapper map (FMP, FMZ)"
also_known_as: []
kinds: ["vector"]
extensions: ["fmp", "fmz"]
mime_types: []
platforms: ["Windows"]
developers: ["NBOS Software"]
first_released: "<=2007"
date_basis: "sourced limit: [a map for Fractal Mapper 8](https://www.nbos.com/nox/item/129) added on 9 July 2007"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# Fractal Mapper map (FMP, FMZ)

Maps of continents, towns, dungeons and star ships for role-playing games, drawn with Fractal Mapper.

## How to recognise it

A text file that starts with these lines ([TrID list](https://mark0.net/soft-trid-deflist-f.html), from 20 files):

```
[Begin]
Definition: The Fractal Mapper Map File
Format: 
```

## Versions and variants

- `.fmp`: the map
- `.fmz`: the same, compressed ([NBOS](https://www.nbos.com/nox/item/129)). The program unpacks it by itself

## What opens it

| Program | What it does |
|---|---|
| [Fractal Mapper](http://www.nbos.com/products/mapper/mapper.htm) (Windows, closed) | the program itself |

## Documentation

- [Fractal Mapper 9](http://www.nbos.com/products/mapper/mapper.htm): what the program does

## Samples

- [City map for Fractal Mapper 8](https://www.nbos.com/nox/item/129), a `.fmz` by a member of NBOS
- [Slovania](https://www.nbos.com/nox/item/443), a map on the exchange site of NBOS

## Original software

- [Fractal Mapper 8.10f trial](https://www.nbos.com/nox/item/144), 39 MB, 2007. It cannot save maps
- [Trial versions](https://www.nbos.com/download/trial-versions) of the maker

## Related formats

None known.

## Technical specification

Not described. The text names, among other things, a line thickness, a grid with place, height and colour, and a random seed, judging by the strings in TrID's definition.

## Open questions and notes

None recorded yet.

## Sources

- [Fractal Mapper 9](http://www.nbos.com/products/mapper/mapper.htm)
