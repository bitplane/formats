---
id: geoscape3d-heightmap
name: "Geoscape3D height map (RAW)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["raw"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2003"
date_basis: "sourced limit: the program's site was saved on 15 December 2003"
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

# Geoscape3D height map (RAW)

A square of heights from Geoscape3D, a Windows program for making landscapes, sold by The Game Creators. The file has no header. No description of the file was found, so this page rests on the list of 3D Object Converter, a closed Windows program that opens it.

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

In the web archive, by The Game Creators:

- [Geoscape3D 1.2.0.10, trial version](http://web.archive.org/web/20060206063731/http://files2.thegamecreators.com:80/geoscape/trial/Geo3d12010Setup.exe), 7 July 2004, 6.8 MB. What it exports has the word "Geoscape3d" written across it
- [Kit for plug-ins](http://web.archive.org/web/20060206051237/http://files2.thegamecreators.com:80/geoscape/PluginSDK.zip): for reading, writing and changing landscapes. Plug-ins run only in the paid version
- [Map tester](http://web.archive.org/web/20060206063737/http://files2.thegamecreators.com:80/geoscape/tester.zip)

None of them was opened for this page.

## Related formats

- [R16, R8 and R32 height map](../r/r16-heightmap.md): the same idea in other programs

## Technical specification

The list describes it as "XxX Short": as many rows as columns, each height a 16-bit number.

## Open questions and notes

No description of the file was found on archive.org, GitHub or the web on 28 December 2026. The kit for plug-ins below has functions for heightmaps and may describe them; it was not opened.

## Sources

- Date, seller: [Geoscape3D, trial version](http://web.archive.org/web/20070103211258/http://geoscape.thegamecreators.com:80/?f=trial); its site was first saved on 15 December 2003
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
