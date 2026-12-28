---
id: aerofly-model
name: "AeroFly model (OBJ, TGO)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["obj", "tgo"]
mime_types: []
platforms: ["Windows"]
developers: ["IPACS"]
first_released: "<=2005"
date_basis: "sourced limit: version 3.60 of 3D Object Converter, November 2005"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "documentation", "date"]
---

# AeroFly model (OBJ, TGO)

The 3D models of the AeroFly flight simulators of IPACS: an `.obj` that is not the one of Wavefront, and a later `.tgo`.

## How to recognise it

By the ending and the folder of the simulator. No signature was found.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.obj` | loads | shapes, materials, texture coordinates | 3.60, November 2005 |
| `.tgo` | loads | shapes, materials, texture coordinates | 4.80, September 2011 |

The list adds "trilist only" to `.obj`: files whose triangles are stored in another way are not read. The newer Aerofly FS keeps its models in `.tmb`, which [HorizonConverter](https://github.com/Serein949/HorizonConverter/tree/0b900b1709b7ed74c6163be0ba1890470ea21dc8) reads; `.tmb` is not covered here.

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

- [aerofly FS 1](https://archive.org/details/Aerofly_CSF), archive.org, 2012
- [aerofly RC 7](https://archive.org/details/aerofly_RC_7_CSF), archive.org, 2014

They were not opened for this page.

## Related formats

None known.

## Technical specification

Nothing is known about the bytes.

## Open questions and notes

Which of the programs uses `.obj` and which `.tgo` was not found out.

The name was searched for by itself on archive.org, the code on GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
