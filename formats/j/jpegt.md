---
id: jpegt
name: "JPEGT"
also_known_as: []
kinds: ["raster"]
extensions: ["jpegt", "jpet", "jpgt"]
mime_types: []
platforms: []
developers: ["Mihai Popa"]
first_released: "2024"
date_basis: "sourced"
registry_ids:
  just_solve: "JPEGT"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# JPEGT

JPEGT and JPEGT+ store a [JPEG](../j/jpeg.md) picture together with a transparency mask. The ArchiveTeam wiki page was written by the format's author, a wiki user named MihaiPopa7. It is meant as a successor to [Hemera Photo-Object](../h/hemera-photo-object.md).

## How to recognise it

The file starts with `JPGT%%`, followed by six bytes:

- JPEGT: `31 41 59 26 53 58`, the first twelve digits of pi
- JPEGT+: `58 53 26 59 41 31`, the same bytes in reverse

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| JPEGT, early | 2024 | Mask is a PNG packed again with deflate, marked `CMPR`. No longer used | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPEGT) |
| JPEGT | 2024 | Mask is a plain PNG | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPEGT) |
| JPEGT+ | 2026 | Mask is a JPEG, for smaller files | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPEGT) |

## What opens it

| Program | What it does |
|---|---|
| [JPEGT converter](https://mpopa2048-source.github.io/jpegt-encoder/) (web page, the author's) | turns PNG into JPEGT or JPEGT+, shows files, and turns them back into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The only description is the author's [ArchiveTeam wiki page](https://fileformats.archiveteam.org/wiki/JPEGT). The converter's page source can be read too.

## Samples

None recorded yet.

## Original software

- [JPEGT converter](https://mpopa2048-source.github.io/jpegt-encoder/): writes both kinds

## Related formats

- [Hemera Photo-Object](../h/hemera-photo-object.md): the same idea, a JPEG with a mask
- [JNG](../j/jng.md): another JPEG with transparency

## Technical specification

After the 12-byte signature come the JPEG picture and then the mask, a PNG or a JPEG. How the lengths are stored is not said.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JPEGT>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPEGT), CC0
- <https://mpopa2048-source.github.io/jpegt-encoder>
