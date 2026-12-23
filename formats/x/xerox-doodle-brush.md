---
id: xerox-doodle-brush
name: "Xerox Doodle brush"
also_known_as: []
kinds: ["raster"]
extensions: ["brush"]
mime_types: []
platforms: []
developers: []
first_released: "1980"
date_basis: "sourced"
registry_ids:
  just_solve: "Xerox Doodle brush"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["versions", "specification", "samples"]
---

# Xerox Doodle brush

Xerox Doodle brush is a simple bi-level image format supported by [Pbmplus/Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm).

We suspect the format is associated with the only Xerox product we can find named Doodle: a paint program for the Xerox Dandelion computer (related to the Xerox Star). Doodle was written by Dan Silva (who later created [Deluxe Paint](../i/ilbm.md)) and Bill Bowman around 1980.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| netpbm brushtopbm | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): brushtopbm

## Documentation

### More links

- [IEEE Bushy Tree wiki: Doodle](http://bushytree.wikia.com/wiki/Doodle)
- [The Xerox "Star": A Retrospective](http://www.digibarn.com/friends/curbow/star/retrospect/)
- [Dan Silva Biography](http://www.amigahistory.co.uk/dansilva.html)
- [Xerox Star](https://en.wikipedia.org/wiki/Xerox_Star) (Discusses Xerox Dandelion)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

Files apparently have a 16-byte header, beginning with `0x01 0x00`.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Xerox_Doodle_brush>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Xerox_Doodle_brush), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
