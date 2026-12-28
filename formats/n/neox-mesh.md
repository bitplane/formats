---
id: neox-mesh
name: "NeoX mesh"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["mesh", "gim", "mtg"]
mime_types: []
platforms: ["Android", "iOS", "Windows"]
developers: ["NetEase"]
first_released: "<=2019"
date_basis: "sourced limit: version 7.0 of 3D Object Converter, February 2019"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date"]
---

# NeoX mesh

3D meshes with bones of games made with the engine NeoX, such as Onmyoji.

## How to recognise it

By the ending `.mesh`. The file starts with a number of 8 bytes, but the tool that was read does not check it, so its value isn't known here.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| neox_tools (open source) | turns it into OBJ, IQE and PMX |
| 3D Object Converter (Windows, closed) | reads it, by its history |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Converter of neox_tools](https://raw.githubusercontent.com/zhouhang95/neox_tools/45c7a65a3c3019c60b81f71c165f72d77ef1c3f9/converter.py)
- [Read me of neox_tools](https://raw.githubusercontent.com/zhouhang95/neox_tools/45c7a65a3c3019c60b81f71c165f72d77ef1c3f9/readme.md)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

- [Onmyoji 1.0.2](https://archive.org/details/onmyoji-1.0.2-ios-7.1) (NetEase, September 2016, iPhone). Changed copy: decrypted; no unchanged copy was found
- [Onmyoji 1.0.15](https://archive.org/details/com.netease.onmyoji-iOS8.0-1.0.15) (NetEase, iPhone). Changed copy: decrypted; no unchanged copy was found
- [Onmyoji 1.8.13](https://archive.org/details/decrypt-download-com.netease.onmyoji.gb) (NetEase, iPhone). Changed copy: decrypted; no unchanged copy was found

None of them was opened for this page.

## Related formats

- [Wavefront OBJ model and MTL material](../w/wavefront-obj.md): one of the formats it is turned into

## Technical specification

| Part | Content |
|---|---|
| start | 8 bytes, then 32 bits that tell whether there are bones |
| bones | number (16 bits), the parents (1 byte each), names of 32 bytes, matrices of 4 by 4 floats |
| parts | for each: vertices, faces, layers of texture coordinates, length of the colour data. A 16-bit 1 ends the list |
| data | positions, normals, faces, texture coordinates and colours |
| weights | 4 bytes with bone numbers and 4 floats for each vertex |

The files are packed in archives with the ending `.npk`. What `.gim` and `.mtg` hold was not found; they stand next to `.mesh` in the list of 3D Object Converter.

## Open questions and notes

None recorded yet.

## Sources

- [Converter of neox_tools](https://raw.githubusercontent.com/zhouhang95/neox_tools/45c7a65a3c3019c60b81f71c165f72d77ef1c3f9/converter.py)
- [Read me of neox_tools](https://raw.githubusercontent.com/zhouhang95/neox_tools/45c7a65a3c3019c60b81f71c165f72d77ef1c3f9/readme.md)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
- [Wikipedia: NetEase](https://en.wikipedia.org/wiki/NetEase), on the engine and its maker
