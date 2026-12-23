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
status: draft
needs: ["date", "versions", "specification", "reverse engineering"]
---

# DrawStudio

DrawStudio is an image format associated with the DrawStudio drawing program for Amiga computers.

There is no known converter/handler for this format, other than the original Amiga program.

## How to recognise it

The file begins with the ASCII string `FORM`, and has a type identifier at offset 8 of `DSDR`.

Names other tools give it: `DrawStudio Drawing`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [DrawStudio Demo](https://aminet.net/package/gfx/edit/DrawStudioFPU)

## Documentation

- Notes: none found

## Samples

- [dexvert samples: drawStudio](https://sembiance.com/fileFormatSamples/image/drawStudio/)
- 160 on DiscMaster

## Original software

- drawSTUDIO (1997); Amiga; full program
- Where: drawSTUDIO on archive.org
- Exports: drawSTUDIO saves PostScript and EPS (feature list); it imports DR2D but does not export it
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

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
