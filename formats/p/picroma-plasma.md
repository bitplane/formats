---
id: picroma-plasma
name: "Picroma Plasma"
also_known_as: ["Plasma Graphics"]
kinds: ["vector"]
extensions: ["plg", "plx"]
mime_types: []
platforms: ["Windows"]
developers: ["Picroma"]
first_released: "2011"
date_basis: "sourced"
registry_ids:
  just_solve: "Picroma Plasma"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Picroma Plasma

Plasma (or Picroma Plasma) is a discontinued vector graphics editor from Picroma. Only one release is known, of 2011. Drawings have the ending `.plg`. Files with the ending `.plx` belong to the program itself. One of them, `gui.plx`, looks like a drawing but holds program code, says the "Restoring" text linked below.

## How to recognise it

From TrID (5 files): the name `PlasmaGraphics` at offset 16, after four 32-bit numbers. TrID gives the ending `.plg`, as the maker did. The ArchiveTeam wiki and PLXML write `.plx`.

## Versions and variants

No versions are recorded.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Picroma Plasma | original program: the program needed a login server, now replaced by a reverse-engineered one; the PLX format itself is not described there |
| PLXML (Plasma-Graphics-File-Parser) | converts `.plx` to and from XML; doesn't draw it; Python |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Plasma-Graphics-File-Parser](https://github.com/ChrisMiuchiz/Plasma-Graphics-File-Parser) (a.k.a. PLXML)

## Documentation

### More links

- [Picroma website](https://picroma.com/)
- [2011 archive of Picroma website](https://web.archive.org/web/20110628163519/https://picroma.com/)
- [Picroma YouTube channel](https://www.youtube.com/user/Picroma/videos)
- [Restoring Picroma Plasma Without Patching it](https://github.com/ChrisMiuchiz/Plasma-Writeup)
- [PLXML](https://github.com/coremaze/Plasma-Graphics-File-Parser): the source is the only description of the layout found

## Samples

Drawings from the maker's site: [Vase.plg](https://web.archive.org/web/20130503201910/http://picroma.com/Content/Images/Plasma/Samples/Vase.plg) (233 kB), [Chart.plg](https://web.archive.org/web/20130503201542/http://picroma.com/Content/Images/Plasma/Samples/Chart.plg) (134 kB), [Flower.plg](https://web.archive.org/web/20130503201548/http://picroma.com/Content/Images/Plasma/Samples/Flower.plg) (460 kB), [Ornamental.plg](https://web.archive.org/web/20130503201553/http://picroma.com/Content/Images/Plasma/Samples/Ornamental.plg) (520 kB) and [Apple.plg](https://web.archive.org/web/20130503201533/http://picroma.com/Content/Images/Plasma/Samples/Apple.plg) (1.6 MB). They were not opened for this page.

## Original software

- [Picroma Plasma](https://archive.org/details/picroma-plasma), 2011, for Windows: the maker's installer (2.3 MB)
- [Plasma: download page](https://web.archive.org/web/20111219052434/http://picroma.com/Downloads/Plasma) of December 2011: for Windows XP, Vista and 7. It needed an account and a connection to the maker's server all the time. The server is gone; the "Restoring" text above tells how others replaced it
- Cube World, on archive.org, is a game by the same makers; whether it holds such files is not known

None of them was opened for this page.

## Related formats

None known.

## Technical specification

A binary file of named objects with properties, such as smooth mesh shapes; PLXML turns it into XML and back.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 946](https://github.com/Hawkynt/PNGCrushCS/issues/946)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Picroma_Plasma>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Picroma_Plasma), CC0
- <https://github.com/coremaze/Plasma-Writeup>
- <https://github.com/coremaze/Plasma-Graphics-File-Parser>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Picroma Plasma Graphics)
- Picroma: [Plasma download page](https://web.archive.org/web/20111219052434/http://picroma.com/Downloads/Plasma), 2011
