---
id: interheart-kg
name: "Interheart KG picture"
also_known_as: ["KG", "GCGK"]
kinds: ["raster"]
extensions: ["kg"]
mime_types: []
platforms: ["Windows"]
developers: ["Interheart", "Candy Soft"]
first_released: "<=2001"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Interheart KG picture

A run-length packed picture with alpha from games of the Japanese makers Interheart and Candy Soft. Two tools call the engine "SystemC".

## How to recognise it

The file starts with `GCGK`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows and writes these files |
| [kgcg2bmp](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/extk2fpk.html) | turns them into BMP; it came with its source |
| [kgcg2png](https://github.com/Inori/FuckGalEngine) | turns them into PNG |
| [packkg](https://github.com/regomne/chinesize) | makes them from PNG |
| [arc_conv](https://github.com/amayra/arc_conv) | converts them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageKG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Interheart/ImageKG.cs)
- [kgcg2png, `main.cpp`](https://github.com/Inori/FuckGalEngine/blob/c966c2bf82975d078beb3b9c0b53f7390d3618d9/FPK/pacfpk/kgcg2png/main.cpp)
- [packkg, `main.rs`](https://github.com/regomne/chinesize/blob/0c7be6eed8e1a0c5ab7b25024fc5e21125967c7f/SystemC/packkg/src/main.rs): shows how the files are written
- [asmodean's page on extk2fpk and kgcg2bmp](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/extk2fpk.html): a list of products from 2001 to 2011 whose archives are known to open

## Samples

None recorded yet.

## Original software

Not found on archive.org, which was searched for the games by Interheart and Candy Soft that GARbro names. The web archive has old trial versions from Candy Soft's site, but it isn't known whether they have this format.

## Related formats

- [Candy Soft EPF picture](../c/candy-soft-epf.md), [Interheart HMP hover map](../i/interheart-hmp.md), [Candy Soft BMPRLE picture](../c/candy-soft-bmprle.md): other pictures of the makers
- [Abogado Powers KG](../a/abogado-kg.md): other files with this ending

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `GCGK` |
| 0x04 | 2 | width |
| 0x06 | 2 | height |
| 0x08 | 4 | size of the packed rows |
| 0x0C | 4 each | the place of each row, counted from the end of this list; top row first |
| then | | the packed rows |

A row is a series of runs in which all pixels have the same alpha value. A run starts with the alpha value and the count, one byte each; the count 0 means 256. If alpha is 0, nothing more follows and the pixels are empty. Else red, green and blue follow for each pixel.

## Open questions and notes

- The date is from the oldest product in the list of asmodean's page. The list is for the archive tool, which came together with kgcg2bmp.

## Sources

- [GARbro, `ImageKG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Interheart/ImageKG.cs)
- [kgcg2png, `main.cpp`](https://github.com/Inori/FuckGalEngine/blob/c966c2bf82975d078beb3b9c0b53f7390d3618d9/FPK/pacfpk/kgcg2png/main.cpp)
- [packkg, `main.rs`](https://github.com/regomne/chinesize/blob/0c7be6eed8e1a0c5ab7b25024fc5e21125967c7f/SystemC/packkg/src/main.rs)
- [asmodean's page on extk2fpk and kgcg2bmp](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/extk2fpk.html)
