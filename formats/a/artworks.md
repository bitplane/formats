---
id: artworks
name: "ArtWorks"
also_known_as: []
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: ["Computer Concepts", "MW Software"]
first_released: ">=1991"
date_basis: "sourced"
registry_ids:
  just_solve: "ArtWorks"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["artWorks"]
opened_by: "unproven decoder only"
status: researched
needs: ["versions", "specification"]
---

# ArtWorks

Drawings from ArtWorks, a drawing program for Acorn's RISC OS computers. Computer Concepts, now called Xara, made it in 1991. MW Software has developed it since 1996.

## How to recognise it

The file starts with `Top!`, and `TopDraw` follows at offset 8.

## Versions and variants

File versions 9 and 10 have been seen, by dexvert's notes. Which release of the program writes which was not found.

## What opens it

| Program | What it does |
|---|---|
| vibe2svg (AI-written decoder in dexvert) | decodes the picture: file versions 9 and 10; layout worked out from 100 sample files; its notes leave record 2C and some header fields unknown; no accuracy figure |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [vibe2svg:artWorks](https://github.com/Sembiance/dexvert/tree/9bf9cc42f2bd7f02c18d07bf0de8919cda49c876/bin/vibe2svg/artWorks)

## Documentation

- [dexvert: `artWorks.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/artWorks/artWorks.txt), AI-written notes from 100 sample files
- [ArtWorks website](http://www.mw-software.com/software/artworks/artworks2.html)
- [Manuals of ArtWorks 1.0 and 1.5](https://archive.org/details/cc-artworks-10-15) (Computer Concepts): user manual, short guide and release notes. They were not opened for this page

## Samples

- [ArtWorks ClipArt CD1](https://archive.org/details/cdrom-riscos-clipart)
- [dexvert samples: artWorks](https://sembiance.com/fileFormatSamples/image/artWorks/)

## Original software

- ArtWorks; RISC OS; full program, sold
- ArtWorks is kept up by MW Software

## Related formats

- [Xar](../x/xar-vector-graphics.md): the format of the Windows program that Xara developed from ArtWorks

## Technical specification

No description by the makers was found. This summary comes from dexvert's notes, which are AI-written and worked out from 100 files. Only the first two items are confirmed by another source, TrID.

- a header of 128 bytes: `Top!`, version (4 bytes), `TopDraw`, then sizes of the page and settings of the editor
- from offset 128 a chain of records, each with links to the one before and to its parent, a length, a type and a number
- a table of colours, found through an offset at 60 in the header

Numbers are little-endian. Lengths are counted in units of 1/46,080 inch, with the origin at the bottom left.

## Open questions and notes

- PrivateEye, an open-source RISC OS viewer, says it shows ArtWorks files
- whether it draws them itself or through the AWRender module was not established
- PNGCrushCS has a request for this format: [issue 894](https://github.com/Hawkynt/PNGCrushCS/issues/894)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ArtWorks>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ArtWorks), CC0
- [dexvert: `bin/vibe2svg/artWorks/artWorks.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/artWorks/artWorks.txt)
- <https://archive.org/details/cdrom-riscos-clipart>
- <https://github.com/dpt/PrivateEye>
- [Wikipedia: ArtWorks](https://en.wikipedia.org/wiki/ArtWorks)
- [dexvert: `artWorks.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/artWorks/artWorks.txt)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `ArtWorks drawing`, from 704 files
- [Manuals of ArtWorks 1.0 and 1.5: list of files](https://archive.org/details/cc-artworks-10-15)
