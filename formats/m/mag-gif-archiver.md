---
id: mag-gif-archiver
name: "MAG (GIF archiver)"
also_known_as: []
kinds: ["raster"]
extensions: ["mag", "gif"]
mime_types: []
platforms: ["DOS"]
developers: ["Mark Gauthier"]
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "MAG (GIF archiver)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["versions", "specification", "samples", "reverse engineering", "documentation"]
---

# MAG (GIF archiver)

Archives made by MAG (Mark Archiver for GIF), a DOS shareware program by Mark Gauthier. It packs files like ZIP does, but handles [GIF](../g/gif.md) pictures in a special way that usually makes them smaller.

## How to recognise it

A `.mag` file looks like an ordinary ZIP file. If a GIF is taken out with a normal unzip program, the result is not a GIF; with version 0.1 it begins with `MAG000`.

## Versions and variants

None recorded yet.

## What opens it

Only the original program is known to give the GIF pictures back. Any ZIP program can unpack the archive, but leaves the pictures in MAG's own form.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

- [MAG 0.1](http://cd.textfiles.com/nightowl/nopv20/029A/MAG02.ZIP), on the Night Owl shareware disc: writes and unpacks the format

## Related formats

- [GIF](../g/gif.md): what it stores
- [ZIP](https://fileformats.archiveteam.org/wiki/ZIP): the container
- [MAG (File Magic)](../m/mag-file-magic.md) is a different format

## Technical specification

A normal ZIP file. Before a GIF is stored, it is turned into an uncompressed form that ZIP can pack better. When it is turned back, the GIF shows the same picture but may not be the same byte for byte. The uncompressed form is not documented.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MAG_(GIF_archiver)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MAG_(GIF_archiver)), CC0
