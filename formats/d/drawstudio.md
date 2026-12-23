---
id: drawstudio
name: "DrawStudio"
also_known_as: []
kinds: ["vector"]
extensions: ["dsdr"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "~1996"
date_basis: "estimate, with a sourced limit of <=1997"
registry_ids:
  just_solve: "DrawStudio"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["drawStudio"]
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# DrawStudio

DrawStudio is a vector drawing program for the Amiga, and `.dsdr` is its [IFF](https://fileformats.archiveteam.org/wiki/IFF) drawing file. No converter is known other than the program itself.

## How to recognise it

Files begin with `FORM`, a 4-byte size, and `DSDRPREF`. Gradient files begin with `FORM`, a size, and `DSDRGRDL` (TrID).

## Versions and variants

None were found.

## What opens it

No open reader for the full picture was found.

## Documentation

None found yet.

## Samples

- [dexvert samples: drawStudio](https://sembiance.com/fileFormatSamples/image/drawStudio/)

## Original software

- [drawSTUDIO](https://archive.org/details/drawSTUDIO) (1997), Amiga, archive.org; writes the format, and saves PostScript and EPS
- [Demo version](https://aminet.net/package/gfx/edit/DrawStudioFPU) on Aminet

## Related formats

- [DR2D](../d/dr2d.md): DrawStudio imports it but does not export it
- [DesignWorks drawing](../d/designworks-drawing.md): another Amiga drawing format

## Technical specification

Not written yet.

## Open questions and notes

- Other work: PNGCrushCS open issue #933 (Legacy DOS/Windows/Amiga vector editors (KwikDraw, WinDraw, PWDraw, Professional Draw, Pro)

## Sources

- Date: <https://archive.org/details/drawSTUDIO>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DrawStudio), CC0
- [dexvert: `src/format/image/drawStudio.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/drawStudio.js)
- <https://archive.org/details/drawSTUDIO>
- <https://discmaster.textfiles.com/file/272/Mecomp-CD.iso/amiga/websites/drawstudio/dsfeatur.html?html=true>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (DrawStudio Drawing)
