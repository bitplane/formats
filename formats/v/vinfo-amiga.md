---
id: vinfo-amiga
name: "Vinfo picture and logo (GFX, LOGO)"
also_known_as: ["Amiga Vinf"]
kinds: ["raster"]
extensions: ["gfx", "logo"]
mime_types: []
platforms: ["Amiga"]
developers: ["Rickard Lundin"]
first_released: "<=1995"
date_basis: "sourced limit: files of December 1995 in the package of Vinfo 2.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# Vinfo picture and logo (GFX, LOGO)

Pictures for Vinfo, a program that shows text and pictures on a television, for example in a hotel. Perhaps they are not a format of their own: Vinfo loads pictures by datatypes, the part of AmigaOS that reads common picture files.

## How to recognise it

Only the endings are known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Vinfo 2.0 (Amiga) | the program itself; needs AmigaOS 3.0 |
| Konvertor (Windows, closed) | reads the files, by its own list, as "Amiga Vinf" |

None of the programs was run for this page.

## Documentation

- [Vinfo 2.0](https://aminet.net/package/gfx/misc/Vinfo20) on Aminet: what the program does, and the files in the package

## Samples

- [Vinfo 2.0](https://aminet.net/package/gfx/misc/Vinfo20) holds `Globe.gfx`, `Meny.gfx`, `Pub.gfx` and `Vinfo.Logo`

## Original software

- [Vinfo 2.0](https://aminet.net/package/gfx/misc/Vinfo20) (1995) for the Amiga

## Related formats

- [ILBM](../i/ilbm.md): the usual picture format of the Amiga

## Technical specification

The bytes aren't described anywhere that was found.

## Open questions and notes

- Look at the first bytes of the files in the package. `FORM` would mean an ordinary ILBM picture.

## Sources

- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
- [Vinfo 2.0](https://aminet.net/package/gfx/misc/Vinfo20)
