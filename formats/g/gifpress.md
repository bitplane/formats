---
id: gifpress
name: "Gifpress"
also_known_as: []
kinds: ["raster"]
extensions: ["gps"]
mime_types: []
platforms: ["DOS"]
developers: ["John Callicotte"]
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Gifpress"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gifpress"]
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering"]
---

# Gifpress

Gifpress is a special-purpose file compression utility for DOS. It compresses only [GIF](../g/gif.md) image files, to its native .GPS format. It was developed by John Callicotte, and distributed as shareware. 

A GPS file can be decompressed back to a GIF file that is functionally identical to the original, but not necessarily byte-for-byte identical.

## How to recognise it

No sure signature. All 21 files that TrID saw have `FF B4 09` at offset 2.

Names other tools give it: `Gifpress GIF`, `Gifpress compressed GIF`.

## Versions and variants

Only version 1.0 of the program was found.

## What opens it

No open reader for the full picture was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

| Program | What it does |
|---|---|
| Gifpress (DOS) | original program: turns the file back into a GIF |

## Documentation

None found yet.

## Samples

- [dexvert samples: gifpress](https://sembiance.com/fileFormatSamples/image/gifpress/)

## Original software

- [Gifpress 1.0](http://cd.textfiles.com/pier/pier06/023/GIFPRESS.ZIP), DOS, shareware; writes the format

## Related formats

- [GIF](../g/gif.md): what is inside
- [GIFBLAST](../g/gifblast.md): another program for the same purpose

## Technical specification

What the ArchiveTeam wiki says:

### Format details

There's clear evidence that Gifpress uses the Cx data compression toolkit (v2.01) by Eugene Nelson and Four Lakes Computing ([cx201e.zip](http://cd.textfiles.com/psl/pslmonthly25/dos/prgmming/cx201e.zip)).

## Open questions and notes

- packed GIF with the original unpacker at hand
- Other work: PNGCrushCS open issue #551 (Gifpress compressed GIF (.gps))

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Gifpress>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Gifpress), CC0
- [dexvert: `src/format/image/gifpress.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gifpress.js)
- [dexvert: `dos/GIFPRESS/GIFPRESS.EXE`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/dos/GIFPRESS/GIFPRESS.EXE)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Gifpress compressed GIF bitmap)
