---
id: eclipse-tile
name: "Eclipse TILE"
also_known_as: []
kinds: ["raster"]
extensions: ["tile"]
mime_types: []
platforms: ["IRIX", "Windows"]
developers: ["Full Color Computing", "Alias Research"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of November 2002 names it; our estimate without a source: perhaps 1993"
registry_ids:
  just_solve: "Eclipse TILE"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["eclipseTILE"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Eclipse TILE

The picture format of Eclipse, an image editor for Silicon Graphics workstations and Windows. It was made for very large pictures, which it stores in squares of 256 by 256 pixels.

## How to recognise it

Files begin with `07 28`, and usually have the text `Eclipse` at offset 16.

Names other tools give it: `Eclipse TILE bitmap`, `Eclipse :tile:`.

## Versions and variants

A number in the header can be 0 or 1; what it changes was not found. Whether the Windows program wrote the same files was not found.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: RGB, CMYK and grey |
| XnView | recognises the files, but dexvert notes that it does not convert them correctly |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: Alias Eclipse](https://en.wikipedia.org/wiki/Alias_Eclipse): history of the program

## Samples

- [Hot Mix 5](https://archive.org/details/hot-mix-5) (SGI-specific format, probably an [EFS](https://fileformats.archiveteam.org/wiki/EFS) image) → demos/Publishing/Alias/dist/.../*.tile
- [dexvert samples: eclipseTILE](https://sembiance.com/fileFormatSamples/image/eclipseTILE/)

## Original software

- [Alias Eclipse 3.1.3](https://archive.org/details/eclipse-3.1.3-irix-6.5.tar), Silicon Graphics (IRIX), archive.org

## Related formats

- [Eclipse proxy](../e/eclipse-proxy.md): small preview of the same picture

## Technical specification

From wuimg: big-endian. `07 28`, a version, width and height, the kind of colour, two names of 32 bytes and some unknown fields. The pixels start at offset 4,096, in squares of 256 by 256 with four bytes for each pixel, bottom row first. Squares at the edges are filled up to full size. No compression.

## Open questions and notes

The program dates from the late 1980s, was sold to Alias in 1990, to Xyvision in 1996 and later to Form & Vision; the last version was 3.1.4 in 2001. Which version first wrote this format was not found.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20021107161257/http://perso.wanadoo.fr:80/pierre.g/xnview/de_formats.html), archived 7 November 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Eclipse_TILE), CC0
- [wuimg: `src/lib/eclipse.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/eclipse.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 133
- [Wikipedia: Alias Eclipse](https://en.wikipedia.org/wiki/Alias_Eclipse)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Eclipse TILE bitmap)
