---
id: aras-360-a3x
name: "ARAS 360 model (A3X)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["a3x"]
mime_types: []
platforms: ["Windows"]
developers: ["ARAS 360 Technologies"]
first_released: "<=2015"
date_basis: "sourced limit: a file shown in a forum on 20 May 2015"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["samples", "documentation", "original software", "date"]
---

# ARAS 360 model (A3X)

A model, such as a car, for ARAS 360, a program for drawing up accidents and crime scenes in 3D. The maker belongs to FARO since 2015.

## How to recognise it

By a forum member's script the file begins with the letters `a3x`, filled up with zero bytes to 8.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.a3x` | loads | shapes, materials | 6.40, February 2016 |

## What opens it

| Program | What it does |
|---|---|
| scripts for Noesis and 3ds Max from the forum thread below | read the shapes; the first does so for one file only |
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

No description by the maker was found.

- [Help with a3x Format needed](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Help%20with%20a3x%20Format%20needed_12864.md), forum thread, May 2015
- [FARO acquires ARAS 360 Technologies](https://www.policemag.com/news/faro-acquires-aras-360-technologies), February 2015
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

None found yet.

## Related formats

None known.

## Technical specification

By the thread numbers have the low byte first. Each point has three numbers for the place and three for the direction of the surface, as 4-byte floating point. Each face takes 24 bytes: three points, a material, a part and more. There are no texture coordinates.

## Open questions and notes

The thread names a page for exchanging models at aras360.com, which was not opened.

The name was searched for by itself on archive.org, the code on GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [Help with a3x Format needed](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Help%20with%20a3x%20Format%20needed_12864.md)
- [FARO acquires ARAS 360 Technologies](https://www.policemag.com/news/faro-acquires-aras-360-technologies)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
