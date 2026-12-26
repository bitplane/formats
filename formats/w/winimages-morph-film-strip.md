---
id: winimages-morph-film-strip
name: "WinImages:morph film strip"
also_known_as: ["MFLM", "Morph film strip"]
kinds: ["raster", "animation"]
extensions: ["flm", "mflm"]
mime_types: []
platforms: ["Windows", "Amiga"]
developers: ["Black Belt Systems"]
first_released: "<=1993"
date_basis: "sourced limit: the date of the first Amiga loader for it; 1993-02"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# WinImages:morph film strip

A plain 24-bit animation from WinImages:morph, a Windows program that turns one picture into another. The strip is its preview of the steps in between.

## How to recognise it

The file begins with the four letters `MFLM`. WinImages:morph calls it `.FLM`. The Amiga loader's own notes call it `.MFLM`.

[Imagemaster's film strips](../i/imagemaster-film-strip.md) are also called `.FLM`, but begin with `IMFM` or `IMCF`.

## Versions and variants

One layout.

## What opens it

| Program | What it does |
|---|---|
| [pillow-imagemaster](https://github.com/bitplane/pillow-imagemaster) (Pillow plugin) | load. Only tried with strips made for the test |
| WinImages:morph (closed, Windows) | load and save |
| Imagemaster (closed, Amiga) | loads one frame, with the module `MFLM` |

## Documentation

- `MORPH.HLP`, with WinImages:morph: what the strip is for, with no layout

## Samples

None was found.

## Original software

- [WinImages:morph 1.0](https://discmaster.textfiles.com/browse/43138/%D0%92%D0%B5%D1%81%D1%91%D0%BB%D1%8B%D0%B5%20%D1%88%D0%B0%D1%80%D0%B6%D0%B8%202.iso/WinImages%20Morph%20V1.0), for Windows 3.1, on a Russian CD at Discmaster
- [Imagemaster 1.60](https://aminet.net/package/gfx/edit/ImageMaster), with the Amiga loader, from Aminet

## Related formats

- [Imagemaster film strip](../i/imagemaster-film-strip.md): the same idea, from the same company, with another layout

## Technical specification

Worked out from the code of both programs. The Amiga loader was run on files made from this layout, and gave the right pixels for every frame. WinImages:morph was only read, not run.

Numbers are little-endian.

| Byte | Size | Meaning |
|---|---|---|
| 0 | 4 | `MFLM` |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 4 | number of frames |
| 16 | | the frames, first one first |

A frame is all of the red, then all of the green, then all of the blue, with a byte for each pixel. Rows go from top to bottom, with nothing between them. So frame `n`, counted from 0, begins at `16 + n × width × height × 3`.

Nothing is packed, and nothing in the file gives the speed.

WinImages:morph opens strips from 1×1 to 1024×1024, with 1 to 4096 frames. The Amiga loader only uses the number of frames to ask which one to load. It opens strips where the number is 0 or too high, as long as the frame is there. It ignores anything after the frame that it loads.

## Open questions and notes

- No file from WinImages:morph was found, so the layout was never compared with a real one. The code that saves and the code that loads agree with it.
- Red is first in the Amiga loader. In WinImages:morph, that is known from the code that saves TGA pictures, where the first colour of a strip goes in the place of red.
- The Amiga module has a part for saving, but it is empty. It says that it worked, and writes nothing.

## Sources

- Date: `mflm.rexx`, with Imagemaster. It lists its first release as 25 February 1993
- Layout in Windows: `MORPH.EXE` (415,232 bytes, 22 March 1993), read 2026-12-24
- Layout on the Amiga: `mflm` (33,268 bytes, 17 March 1994), the module of Imagemaster, read and run 2026-12-24
- What it is for: `MORPH.HLP` (106,326 bytes, 22 March 1993), read 2026-12-24
