---
id: figaro-dst
name: "Figaro DST"
also_known_as: ["DST2", "Figaro version 2 format"]
kinds: ["scientific or geospatial"]
extensions: ["dst"]
mime_types: []
platforms: []
developers: ["Keith Shortridge"]
first_released: "<=2004"
date_basis: "date of the Figaro manual that describes the files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Figaro DST

Figaro is an astronomy package for images and spectra, begun at Caltech and continued at the Anglo-Australian Observatory. Its version 2 kept data in `.dst` files. They use the container of [Starlink NDF](../s/starlink-ndf.md) with other names in the tree.

## How to recognise it

- The file starts with `53 44 53` ("SDS") and a version byte, like any HDS file.
- The tree has an item `Z` with `DATA` in it. An NDF has `DATA_ARRAY` instead.

## Versions and variants

- Later versions of Figaro work with NDF files that end in `.sdf`, and still read `.dst`.

## What opens it

| Program | What it does |
|---|---|
| [Starlink software](https://github.com/Starlink/starlink) | The DST2NDF command of its CONVERT package turns a `.dst` into an NDF; Figaro itself reads both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DST2NDF](https://starlink.eao.hawaii.edu/docs/sun55.htx/sun55ss4.html), section of the CONVERT manual with the table of all items
- [dst2ndf.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/convert/dst2ndf.f) and [con_dst2n.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/convert/libcon/con_dst2n.f), source of the converter
- [SUN/86, Figaro manual](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/figaro/sun86.tex), LaTeX source

## Samples

None recorded yet.

## Original software

- Figaro

## Related formats

- [Starlink NDF and HDS](../s/starlink-ndf.md): the container, byte by byte, and the format that followed

## Technical specification

The bytes of the container are on the page [Starlink NDF and HDS](../s/starlink-ndf.md). The items of the tree:

| Item | Content |
| --- | --- |
| `Z.DATA` | The picture or spectrum |
| `Z.ERRORS` | Error of each value. An NDF keeps the square of this |
| `Z.QUALITY` | Quality, one byte per value |
| `Z.IMAGINARY` | Imaginary part of complex data |
| `Z.LABEL`, `Z.UNITS` | Texts |
| `Z.MAGFLAG` | 1 if the values are magnitudes |
| `Z.RANGE` | A range; the documents that were read don't say of what |
| `Z.FLAGGED` | Whether there are flagged bad pixels |
| `X.DATA`, `Y.DATA`, `T`, `U`, `V`, `W` | Coordinates along axes 1 to 6 |
| `X.ERRORS`, `X.WIDTH`, `X.LABEL`, `X.UNITS`, `X.LOG` | Further items of an axis; the other axes have the same |
| `OBS` | Notes on the observation, such as `OBJECT`, `SECZ` and `TIME` |
| `FITS` | FITS header, one item per keyword |
| `COMMENTS`, `TABLE`, `MORE` | Further items |

## Open questions and notes

- Whether the magnitude flag and range had fixed types in all versions was not checked.

## Sources

- Developer and history: [SUN/86](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/figaro/sun86.tex)
- [DST2NDF](https://starlink.eao.hawaii.edu/docs/sun55.htx/sun55ss4.html)
- [dst2ndf.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/convert/dst2ndf.f)
- [con_dst2n.f](https://github.com/Starlink/starlink/blob/0c8585183907e6a9b78f5b0478c736ad8db57aca/applications/convert/libcon/con_dst2n.f)
