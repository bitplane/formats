---
id: harvard-f-x-drawing-and-effects
name: "Harvard F/X drawing and effects"
also_known_as: []
kinds: ["vector"]
extensions: ["hdp", "hfx"]
mime_types: []
platforms: ["Windows"]
developers: ["Software Publishing Corporation"]
first_released: "<=1993"
date_basis: "sourced limit: a magazine of November 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["harvardFXAdditionalGraphics"]
opened_by: "original software"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
---

# Harvard F/X drawing and effects

Drawings and effects of F/X, the drawing part of Harvard Graphics for Windows.

## How to recognise it

RIFF files with `HDRWDRHD` at offset 8 (TrID, from 12 drawings and 20 effect files). By the manual of version 4.0, `.hfx` is a drawing and `.hdp` a palette.

## Versions and variants

Another drawing format of the same family, Harvard Draw for Windows (`.hdw`), begins in the same way (TrID).

## What opens it

| Program | What it does |
|---|---|
| Harvard F/X, part of Harvard Graphics for Windows (closed) | the program itself |

No open reader for the full picture was found.

## Documentation

- [Using Harvard Graphics and Harvard F/X 4.0 for Windows 95](https://archive.org/details/using-harvard-graphics-and-harvard-fx-4.0-for-windows-95-spc-1995) (1995), the manual

## Samples

None recorded yet.

## Original software

- [Harvard Graphics for Windows 1.00](https://archive.org/details/hgw.-002) (1991), archive.org; whether it has the F/X part was not checked
- [Harvard Graphics 4.0 for Windows 95](https://archive.org/details/harvard-graphics-4.0-for-windows-95-spc-1995-disk-13-of-13) (1995), 13 disks. Its manual covers F/X
- [Harvard Graphics 3.0 for Windows](https://archive.org/details/hgwin-30) (1994)
- [Harvard Graphics 2.0 for Windows](https://archive.org/details/spc-harvard-graphics-2.0-2.0-1993-09-english-cd) (1993), a trial copy. F/X came with version 2, says a magazine; whether it is on this disc was not checked

## Related formats

- [Harvard Graphics](../h/harvard-graphics.md): the main program
- [Harvard Montage album](../h/harvard-montage-album.md): by the same makers
- [Harvard Draw](../h/harvard-draw.md): the drawing program of the same makers

## Technical specification

Not written yet.

## Open questions and notes

- RIFF files of type HDRW with named parts (LAYR, CHNK)

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Harvard F/X Drawing)
- <https://archive.org/details/hgw.-002>
- [Using Harvard Graphics and Harvard F/X 4.0](https://archive.org/details/using-harvard-graphics-and-harvard-fx-4.0-for-windows-95-spc-1995)
- [Australian Personal Computer, November 1993](https://archive.org/details/apc-1993_11), about version 2 with F/X
