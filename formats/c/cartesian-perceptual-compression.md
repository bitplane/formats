---
id: cartesian-perceptual-compression
name: "Cartesian Perceptual Compression"
also_known_as: ["CPC"]
kinds: ["raster"]
extensions: ["cpi", "cpc"]
mime_types: []
platforms: []
developers: ["Cartesian Products"]
first_released: "~1997"
date_basis: "estimate, with a sourced limit of <=1997"
registry_ids:
  just_solve: "Cartesian Perceptual Compression"
  pronom: ["fmt/727"]
  wikidata: []
  loc: ["fdd000007"]
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# Cartesian Perceptual Compression

Cartesian Perceptual Compression (CPC) is a proprietary lossy-compressed bi-level image file format developed by Cartesian Products.

## How to recognise it

Files begin with bytes `43 50 43 B2`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Cartesian Perceptual Compression image format | not given | [fmt/727](https://pronom.nationalarchives.gov.uk/fmt/727) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Cartesian CPC Tool (Windows, closed; reading and converting is free) | original program: converts CPC to TIFF |

## Documentation

- [CPC Technical Information](http://www.cartesianinc.com/Tech/) by the maker; tells what it does, not how a file is built
- [CPC Tool User's Guide](https://www.cartesianinc.com/Help/CPCTool-Doc.html), version 5.2
### More links
- [Cartesian Products, Inc.](http://www.cartesianinc.com/)
- [Wikipedia article](https://en.wikipedia.org/wiki/Cartesian_Perceptual_Compression)

## Samples

- <http://www.cartesianinc.com/Demo/CPCStreams/>

## Original software

- CPC Tool; Windows 32-bit; free to unpack; packing on an evaluation licence of up to 1,000 pages
- CPC Tool writes TIFF, CALS and JEDMICS

## Related formats

- [CCITT Group 4](../c/ccitt-group-4.md): the usual packing for scanned pages, which it was made to beat

## Technical specification

Not written yet.

## Open questions and notes

- JSTOR converted its online archive to CPC in 1997
- PNGCrushCS has a request for this format: [issue 544](https://github.com/Hawkynt/PNGCrushCS/issues/544)

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/Cartesian_Perceptual_Compression) (JSTOR changed its archive to it in 1997)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Cartesian_Perceptual_Compression), CC0
- <https://www.cartesianinc.com/Help/CPCTool-Doc.html>
- <https://en.wikipedia.org/wiki/Cartesian_Perceptual_Compression>
- <https://cartesianinc.com/Products/CPCTool>
