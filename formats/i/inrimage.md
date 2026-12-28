---
id: inrimage
name: "INRimage"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["inr"]
mime_types: []
platforms: []
developers: ["Inria"]
first_released: "~1980"
date_basis: "unsourced estimate"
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

# INRimage

INRimage holds pictures and 3D scans for research. It comes from Inria, a research centre in France.

## How to recognise it

Files begin with `#INRIMAGE`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (Java) | reads the pixels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: INR](https://bio-formats.readthedocs.io/en/stable/formats/inr.html)

## Samples

None recorded yet.

## Original software

- [Record of the project `inrimage`](https://repos.ecosystem.code.gouv.fr/hosts/gitlab.lip6.fr/repositories/inrimage%2Finrimage) in a French list of public source code. It names the place of the source, gitlab.lip6.fr in Paris, which didn't answer when this page was written

## Related formats

None recorded yet.

## Technical specification

From Bio-Formats: a text header with lines such as `XDIM=`, `YDIM=`, `ZDIM=`, `TYPE=` and `PIXSIZE=`, and then the plain numbers.

## Open questions and notes

The format's own page at inria.fr no longer exists.

## Sources

- Date: no source
- [Bio-Formats: INRReader.java](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/INRReader.java)
- [Bio-Formats: INR](https://bio-formats.readthedocs.io/en/stable/formats/inr.html)
