---
id: spif
name: "SPIF"
also_known_as: []
kinds: ["raster"]
extensions: ["spif"]
mime_types: []
platforms: []
developers: []
first_released: "<=2012"
date_basis: "sourced"
registry_ids:
  just_solve: "SPIF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# SPIF

SPIF (Streaming Progressive Image Format; not to be confused with [SPIFF](../s/spiff.md)) is an experimental multi-resolution image file format, along with a [JavaScript](https://fileformats.archiveteam.org/wiki/JavaScript) library that helps to make efficient use of it on the web.

A SPIF file appears to be essentially a "container" or "archive" file, containing multiple independent [JPEG](../j/jpeg.md) files.

## How to recognise it

Not recorded yet.

## Versions and variants

Only one version is known.

## What opens it

SPIF's own JavaScript viewer shows the files in a web browser. Any program that can find [JPEG](../j/jpeg.md) files inside another file could take the pictures out.

## Documentation

### More links

- [SPIF website](http://fhtr.org/multires/spif/spif.html)
- [Source code at GitHub](https://github.com/kig/multires)

## Samples

- <https://github.com/kig/multires/blob/master/spif/test.spif>

## Original software

- [multires on GitHub](https://github.com/kig/multires): the viewer and tools; open source

## Related formats

- [JPEG](../j/jpeg.md): the pictures inside

## Technical specification

A header lists the start and size of each picture. The pictures follow, smallest first. Each is the same picture at another size. The viewer loads only as far as it needs for the size on the screen.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/SPIF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SPIF), CC0
- <http://fhtr.org/multires/spif/spif.html>
