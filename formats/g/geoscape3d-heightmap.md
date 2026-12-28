---
id: geoscape3d-heightmap
name: "Geoscape3D height map (RAW)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["raw"]
mime_types: []
platforms: []
developers: []
first_released: "<=2004"
date_basis: "sourced limit: version 2.40 of 3D Object Converter, January 2004"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "documentation", "original software", "date"]
---

# Geoscape3D height map (RAW)

A square of heights from Geoscape3D, without a header. No other source on the file was found, so this page rests on the list of 3D Object Converter, a closed Windows program that opens it.

## How to recognise it

By the ending and the size only. A square of n x n heights with 16 bits each has 2 x n x n bytes.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.raw` | loads | shapes | 2.40, January 2004 |

## What opens it

| Program | What it does |
|---|---|
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

No description was found.

- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

None found yet.

## Related formats

- [R16, R8 and R32 height map](../r/r16-heightmap.md): the same idea in other programs

## Technical specification

The list describes it as "XxX Short": as many rows as columns, each height a 16-bit number.

## Open questions and notes

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026, without finding anything on the file.

## Sources

- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
