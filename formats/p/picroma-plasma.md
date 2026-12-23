---
id: picroma-plasma
name: "Picroma Plasma"
also_known_as: ["Plasma Graphics"]
kinds: ["vector"]
extensions: ["plx"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "2011"
date_basis: "sourced"
registry_ids:
  just_solve: "Picroma Plasma"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "original software"]
---

# Picroma Plasma

Plasma (or Picroma Plasma) is a discontinued vector graphics editor from Picroma.

## How to recognise it

From TrID (5 files): the name `PlasmaGraphics` at offset 16, after four 32-bit numbers. TrID calls the extension `.plg`.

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

None recorded yet.

## Original software

- Picroma Plasma; Windows
- Cube World, on archive.org, is a game by the same makers; whether it holds such files is not known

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
