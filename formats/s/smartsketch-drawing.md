---
id: smartsketch-drawing
name: "SmartSketch drawing"
also_known_as: ["SSK"]
kinds: ["vector"]
extensions: ["ssk"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["FutureWave Software"]
first_released: "<=1994"
date_basis: "sourced limit: the year of version 1.0 of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["reverse engineering"]
---

# SmartSketch drawing

Drawings of SmartSketch, the drawing program that later grew into FutureSplash Animator and then into Flash. It was first meant for computers with a pen.

## How to recognise it

No mark was found. A list gives the ending `.skk`, but the program's own files end in `.ssk`, so that is probably a slip.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| SmartSketch (Windows, Macintosh, closed) | the program itself |

## Documentation

No description was found.

- [`SKETCH.INF`](https://archive.org/download/fwave-smartsketch/SmartSketch.iso/SKETCH.INF), the list that the installer works from: it names every file on the disc

## Samples

- The disc at the [Internet Archive](https://archive.org/details/fwave-smartsketch) holds 16 files of clip art, such as `people.ssk` (550,400 bytes), `flowers.ssk`, `animals.ssk` and `shapes.ssk` (24,064 bytes), seven lessons and `qwkstart.ssk`. They are packed as `.SS_`, and the installer unpacks them

## Original software

- [SmartSketch 1.0](https://winworldpc.com/product/smartsketch) (1994) at WinWorld
- [SmartSketch for Windows](https://archive.org/details/fwave-smartsketch) (1994) at the Internet Archive, a CD image

None of them was opened for this page. "SmartSketch 4" by Intergraph is a different program.

## Related formats

- [Flash source document, binary (FLA, SPA)](../f/flash-fla-binary.md): the documents of Flash, which grew out of this program
- [SWF](../s/swf.md): the films of Flash

## Technical specification

The layout isn't described anywhere that was found. The clip art and the program are both there, so it can be worked out from them. The sizes given in `SKETCH.INF` are all multiples of 512, as in files made of sectors.

## Open questions and notes

- Whether the drawing is an OLE compound file, as the sizes suggest and as the first documents of Flash are
- How close the shapes are to those of Flash

## Sources

- [SmartSketch at WinWorld](https://winworldpc.com/product/smartsketch)
- [SmartSketch at the Internet Archive](https://archive.org/details/fwave-smartsketch)
- [`SKETCH.INF`](https://archive.org/download/fwave-smartsketch/SmartSketch.iso/SKETCH.INF)
