---
id: need-for-speed-fam
name: "Need for Speed FAM"
also_known_as: ["wwww block"]
kinds: ["texture"]
extensions: ["fam"]
mime_types: []
platforms: []
developers: ["Electronic Arts"]
first_released: "1994"
date_basis: "sourced limit: the year of the game"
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

# Need for Speed FAM

Files from the racing game The Need for Speed. A `.fam` file is a container that holds the pictures and 3D models along a track.

## How to recognise it

Begins with `wwww`.

## Versions and variants

No versions were found. TailsLab describes the same container under [FAM and CFM](https://andygura.github.io/tailslab/tnfs-se/wwwwblock/).

## What opens it

| Program | What it does |
|---|---|
| [TailsLab](https://github.com/AndyGura/nfs-resources-converter), before called nfs-resources-converter | shows the pictures and saves them as PNG; can put 3D models (OBJ) back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TailsLab: Need for Speed file formats](https://andygura.github.io/tailslab/), made from the program's own code
- [FAM and CFM](https://andygura.github.io/tailslab/tnfs-se/wwwwblock/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [FSH and QFS](../f/fsh-ea-sports.md): the picture archives of the same game

## Technical specification

From TailsLab. All numbers are little-endian and have 4 bytes. The file has `wwww`, the number of parts, then where each part begins. There are four parts: the ground, the objects beside the road, the horizon, and the 3D models with their pictures.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Need_for_Speed>
- <https://raw.githubusercontent.com/AndyGura/nfs-resources-converter/main/README.md>
- <https://andygura.github.io/tailslab/tnfs-se/wwwwblock/>
