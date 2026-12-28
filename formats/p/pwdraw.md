---
id: pwdraw
name: "PWDraw"
also_known_as: []
kinds: ["raster", "vector"]
extensions: ["drw"]
mime_types: []
platforms: ["Windows"]
developers: ["PeachWare"]
first_released: "1995"
date_basis: "sourced"
registry_ids:
  just_solve: "PWDraw"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "samples", "reverse engineering", "documentation"]
---

# PWDraw

PWDraw is a simple drawing program for Windows 3.x. It was developed by PeachWare (contact: Charles Davis). It has a .drw vector graphics format.

## How to recognise it

DRW files are observed to start with bytes (hex) `20 03 84 03`. Non-empty files likely always have ASCII "`CStroke`" at offset 12.

## Versions and variants

None recorded.

## What opens it

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [PWDraw](http://cd.textfiles.com/clubsoftware/PWDRAW/) - Feature-limited demo

## Documentation

None found.

## Samples

None recorded yet.

## Original software

- PWDraw; Windows 16-bit; demo; the format owner's own
- [PWDraw](http://cd.textfiles.com/clubsoftware/PWDRAW/) for Windows, 1995: the limited version, with three colours. Its text calls it a simple paint program aimed at children. The program itself was not opened for this page.
- The wiki calls it feature-limited; whether it saves is not stated

## Related formats

None known.

## Technical specification

Not known, apart from the bytes at the start.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 933](https://github.com/Hawkynt/PNGCrushCS/issues/933)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PWDraw>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PWDraw), CC0
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PWDraw drawing, from 3 files)
- [Folder of PWDraw at textfiles.com](http://cd.textfiles.com/clubsoftware/PWDRAW/): `README.TXT` and `FILE_ID.DIZ`
