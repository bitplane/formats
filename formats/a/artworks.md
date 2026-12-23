---
id: artworks
name: "ArtWorks"
also_known_as: []
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Acorn"]
developers: []
first_released: ">=1991"
date_basis: "sourced"
registry_ids:
  just_solve: "ArtWorks"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["artWorks"]
opened_by: "AI-written decoder only"
status: draft
needs: ["versions", "reverse engineering"]
---

# ArtWorks

ArtWorks is a vector graphics editor, and associated file format, for RISC OS.

It was originally developed by the company now known as Xara (see also [Xar (vector graphics)](../x/xar-vector-graphics.md)). It is currently maintained by MW Software.

## How to recognise it

At least some ArtWorks files begin with ASCII "`Top!`".

Names other tools give it: `ArtWorks drawing`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| vibe2svg (AI-written decoder in dexvert) | decodes the picture: file versions 9 and 10; layout worked out from 100 sample files; its notes leave record 2C and some header fields unknown; no accuracy figure |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [vibe2svg:artWorks](https://github.com/Sembiance/dexvert/tree/master/bin/vibe2svg/artWorks)

## Documentation

- [vibe2svg:artWorks/artWorks.txt](https://github.com/Sembiance/dexvert/blob/master/bin/vibe2svg/artWorks/artWorks.txt)

### More links

- [ArtWorks](https://en.wikipedia.org/wiki/ArtWorks)
- [ArtWorks website](http://www.mw-software.com/software/artworks/artworks2.html)

## Samples

- [ArtWorks ClipArt CD1](https://archive.org/details/cdrom-riscos-clipart)
- [dexvert samples: artWorks](https://sembiance.com/fileFormatSamples/image/artWorks/)
- a clip-art CD on archive.org

## Original software

- ArtWorks; RISC OS; full program, sold
- Where: ArtWorks is kept up by MW Software
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- PrivateEye, an open-source RISC OS viewer, says it shows ArtWorks files
- whether it draws them itself or through the AWRender module was not established
- Other work: PNGCrushCS issue 894

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ArtWorks>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ArtWorks), CC0
- [dexvert: `bin/vibe2svg/artWorks/artWorks.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/artWorks/artWorks.txt)
- <https://archive.org/details/cdrom-riscos-clipart>
- <http://justsolve.archiveteam.org/wiki/ArtWorks>
- <https://github.com/dpt/PrivateEye>
