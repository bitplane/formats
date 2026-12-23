---
id: foto-mosaic-edda-database
name: "Foto-Mosaic-Edda Database"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["dat", "idx", "fmedb"]
mime_types: []
platforms: []
developers: []
first_released: "2004?"
date_basis: "sourced"
registry_ids:
  just_solve: "Foto-Mosaic-Edda Database"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "samples", "original software", "reverse engineering"]
---

# Foto-Mosaic-Edda Database

A Foto-Mosaic-Edda Database is used by Foto-Mosaic-Edda (called just "Foto-Mosaic" before a rewrite in version 5.3.0 (2009) (source: <https://web.archive.org/web/20100527063456/http://sixdots.de/mosaik/changelog.txt))>, a program by Steffen Schirmer (source: <https://web.archive.org/web/20041226201450/http://www.sixdots.de/mosaik/en/download.php)> that takes a large number of images and arranges and colors them into a "mosaic" that resembles another image, to store the constituent images. It is presumably a collection of thumbnails (of user-choosable size) of these images. It consisted of two files, one starting with ".dat" (which looks to be nothing more than a concatenation of the images) and the other with ".idx" (an index), before v. 5.3.0; afterwards, it is a single file with extension ".fmedb".

## How to recognise it

Post-5.3.0 databases start with [ASCII](https://fileformats.archiveteam.org/wiki/ASCII) `FMEDB`. Index files seem to start with the bytes `0D 4D 49 44 58 44 41 54 48 45 41 44 45 52`, which is 0x0D followed by "MIDXDATAHEADER" in [ASCII](https://fileformats.archiveteam.org/wiki/ASCII).

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

## Documentation

### More links

- [First website](https://web.archive.org/web/20041023064839/<http://www.sixdots.de/mosaik/en/)>
- [Second website](https://fmedda.com/en/home)

## Samples

None recorded yet.

## Original software

- Foto-Mosaic-Edda; Windows
- Best starting point available: nothing found yet
- Remark: its maker's sites are on the wiki; not checked for a copy

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Foto-Mosaic-Edda_Database>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Foto-Mosaic-Edda_Database), CC0
