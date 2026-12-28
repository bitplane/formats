---
id: havok-vision-model
name: "Havok Vision Engine model (MODEL)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["model"]
mime_types: []
platforms: ["Windows"]
developers: ["Havok"]
first_released: "<=2016"
date_basis: "sourced limit: version 6.40 of 3D Object Converter, February 2016"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["samples", "documentation", "date"]
---

# Havok Vision Engine model (MODEL)

The 3D models of games built with the Havok Vision Engine. The list knows them from Azera Online; the online game Swords of Legends has them too.

## How to recognise it

By the ending. No signature was found.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.model` | loads | shapes, materials, texture coordinates | 6.40, February 2016 |

## What opens it

| Program | What it does |
|---|---|
| Model Researcher | a general tool; a user shows the settings for one file |
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

No description by the makers was found.

- [Sword of Legend Meshes](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Sword%20of%20Legend%20Meshes_26709.md), forum thread: offsets of one file, and a picture from the maker of 3D Object Converter
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

- [Swords of Legends Online](https://store.steampowered.com/app/1418100/Swords_of_Legends_Online/) on Steam (the address comes from the thread; not opened)

## Related formats

None known.

## Technical specification

For one file a user gives: the number of corners as a 32-bit number at offset 0x60, the first corner at 0x86 and the first texture coordinate at 0x9A. The places in other files will differ.

## Open questions and notes

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [Sword of Legend Meshes](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Sword%20of%20Legend%20Meshes_26709.md)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
