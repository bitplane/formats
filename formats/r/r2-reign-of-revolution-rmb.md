---
id: r2-reign-of-revolution-rmb
name: "R2: Reign of Revolution model"
also_known_as: ["R2Online RMB"]
kinds: ["3D model or scene"]
extensions: ["rmb"]
mime_types: []
platforms: ["Windows"]
developers: ["NHN", "Webzen"]
first_released: "<=2014"
date_basis: "sourced limit: a script for 3ds Max of 2014"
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

# R2: Reign of Revolution model

3D models with bones of the online game R2: Reign of Revolution.

## How to recognise it

By the ending `.rmb`. No signature was found.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Script for 3ds Max by chroox | reads it. Its users say that it opens only some of the files |
| 3D Object Converter (Windows, closed) | reads it, by its list |

No files have been opened to test it.

## Documentation

- [R2 Online rmb](https://www.zenhax.com/viewtopic.php@t=190.html), a thread at ZenHAX with the script
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)

## Samples

None recorded yet.

## Original software

- [R2 Online, old clients](https://archive.org/details/r2_online), Windows. The item is dated October 2006, but also holds later clients. It was not opened for this page.

## Related formats

None known.

## Technical specification

By the script, the file holds:

| Part | Content |
|---|---|
| textures | a list of names in fields of 259 bytes |
| meshes | two names of 63 bytes, three numbers for the kind, the numbers of vertices and faces |
| bones | the name and the parent's name in 64 bytes each, three matrices of 4 by 4 floats |
| weights | 4 bones and 4 weights for each vertex |

## Open questions and notes

None recorded yet.

## Sources

- [R2 Online rmb](https://www.zenhax.com/viewtopic.php@t=190.html)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
