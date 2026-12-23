---
id: gifpress
name: "Gifpress"
also_known_as: []
kinds: ["raster"]
extensions: ["gps"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Gifpress"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gifpress"]
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# Gifpress

Gifpress is a special-purpose file compression utility for DOS. It compresses only [GIF](../g/gif.md) image files, to its native .GPS format. It was developed by John Callicotte, and distributed as shareware. 

A GPS file can be decompressed back to a GIF file that is functionally identical to the original, but not necessarily byte-for-byte identical.

## How to recognise it

It's not known how to identify a GPS file from its contents, though in limited testing, the bytes `0xff 0xb4` always appeared at offset 2.

Names other tools give it: `Gifpress GIF`, `Gifpress compressed GIF`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| gifpress (run by dexvert, dos) | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Gifpress v1.0](http://cd.textfiles.com/pier/pier06/023/GIFPRESS.ZIP)

## Documentation

None found yet.

## Samples

- [dexvert samples: gifpress](https://sembiance.com/fileFormatSamples/image/gifpress/)

## Original software

- GIFPRESS; DOS; full program
- Where: GIFPRESS.EXE is in dexvert's repository; its script names bsa.zip on the SAC archive as the source
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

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
