---
id: chuanshuo-mesh
name: "Chuanshuo Online model (MESH)"
also_known_as: []
kinds: ["3D model or scene", "animation"]
extensions: ["mesh", "bp", "anim"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2022"
date_basis: "sourced limit: files shown in a forum on 2 March 2022"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["documentation", "original software", "date"]
---

# Chuanshuo Online model (MESH)

The characters of Chuanshuo Online, a Chinese online game: `.mesh` for points and faces, `.bp` for the bones and `.anim` for the movement.

## How to recognise it

By the forum thread a `.mesh` begins with the letters `MESH2.00`.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.mesh` | loads | shapes, texture coordinates | 9.0, May 2022 |

## What opens it

| Program | What it does |
|---|---|
| 3D Object Converter (Windows, closed) | reads it, by its list |
| [Chuanshuo_mesh_to_obj](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/21922_Chuanshuo_mesh_to_obj.zip) | turns `.mesh` into Wavefront OBJ, by the forum thread |

## Documentation

No description was found.

- [chuanshuo OL 3D models samples](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/chuanshuo%20OL%203D%20models%20samples_25104.md), forum thread, March 2022
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

- [chuanshuo OL.zip](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/21872_chuanshuo%20OL.zip), from the forum thread

## Original software

Not found. The titles on archive.org were searched for the name on 28 December 2026.

## Related formats

None known.

## Technical specification

By the thread the 8 letters are followed by 4 zero bytes and a 4-byte count, low byte first. An `.anim` has the number of pictures, an unknown number and the number of bones, then for each bone a name and 40 bytes for each picture.

## Open questions and notes

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [chuanshuo OL 3D models samples](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/chuanshuo%20OL%203D%20models%20samples_25104.md)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
