---
id: need-for-speed-fam-qfs
name: "Need for Speed FAM / QFS"
also_known_as: ["wwww block", "SHPI"]
kinds: ["texture"]
extensions: ["fam", "qfs"]
mime_types: []
platforms: []
developers: ["Electronic Arts"]
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Need for Speed FAM / QFS

Files with pictures from the racing game The Need for Speed and its sequels. A `.fam` file holds the pictures and 3D models along a track. A `.qfs` file is a packed `.fsh` file, Electronic Arts' own archive of pictures.

## How to recognise it

A `.fam` file begins with `wwww`. A `.qfs` file is packed, and begins with `SHPI` after unpacking.

## Versions and variants

The two extensions are different formats:

| Extension | What it is | Source |
|---|---|---|
| `.fam` | a container with further containers, pictures and 3D models | [TailsLab](https://andygura.github.io/tailslab/tnfs-se/wwwwblock/) |
| `.qfs` | a packed `.fsh` archive of pictures and palettes, used up to Hot Pursuit 2 | [TailsLab](https://andygura.github.io/tailslab/tnfs-se/shpiblock/) |

## What opens it

| Program | What it does |
|---|---|
| [TailsLab](https://github.com/AndyGura/nfs-resources-converter), before called nfs-resources-converter | opens both, shows the pictures and saves them as PNG. It can also put PNG files back into `.qfs`, and 3D models (OBJ) back into `.fam` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TailsLab: Need for Speed file formats](https://andygura.github.io/tailslab/), made from the program's own code
- [FAM and CFM](https://andygura.github.io/tailslab/tnfs-se/wwwwblock/)
- [FSH and QFS](https://andygura.github.io/tailslab/tnfs-se/shpiblock/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [FSH](../f/fsh-ea-sports.md): the same archive without packing

## Technical specification

From TailsLab. All numbers are little-endian and have 4 bytes.

- `.fam`: `wwww`, the number of parts, then where each part begins. There are four parts: the ground, the objects beside the road, the horizon, and the 3D models with their pictures.
- `.qfs` after unpacking: `SHPI`, the length, the number of items, a four-letter code of unknown meaning, then a name and a position for each item. Items are pictures and palettes.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Need_for_Speed>
- <https://raw.githubusercontent.com/AndyGura/nfs-resources-converter/main/README.md>
- <https://andygura.github.io/tailslab/tnfs-se/wwwwblock/>
- <https://andygura.github.io/tailslab/tnfs-se/shpiblock/>
