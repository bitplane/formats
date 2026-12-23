---
id: cartesian-perceptual-compression
name: "Cartesian Perceptual Compression"
also_known_as: []
kinds: ["raster"]
extensions: ["cpi", "cpc"]
mime_types: []
platforms: []
developers: []
first_released: "~1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Cartesian Perceptual Compression"
  pronom: ["fmt/727"]
  wikidata: []
  loc: ["fdd000007"]
  dexvert: []
opened_by: "nothing found"
status: draft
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

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [CPC Technical Information](http://www.cartesianinc.com/Tech/)
- [Cartesian Products, Inc.](http://www.cartesianinc.com/)
- [Wikipedia article](https://en.wikipedia.org/wiki/Cartesian_Perceptual_Compression)

## Samples

- <http://www.cartesianinc.com/Demo/CPCStreams/>

## Original software

- CPC Tool; Windows 32-bit; free to unpack; packing on an evaluation licence of up to 1,000 pages
- Where: no copy found by title on archive.org
- Exports: CPC Tool writes TIFF, CALS and JEDMICS
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- JSTOR converted its online archive to CPC in 1997
- Other work: PNGCrushCS open issue #544 (Cartesian Perceptual Compression (CPC))

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Cartesian_Perceptual_Compression), CC0
- <https://www.cartesianinc.com/Help/CPCTool-Doc.html>
- data/p3/obtain/hits.json
- <https://en.wikipedia.org/wiki/Cartesian_Perceptual_Compression>
- <https://cartesianinc.com/Products/CPCTool>
