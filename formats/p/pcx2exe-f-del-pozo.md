---
id: pcx2exe-f-del-pozo
name: "PCX2EXE (F. del Pozo)"
also_known_as: []
kinds: ["raster"]
extensions: ["exe"]
mime_types: []
platforms: ["DOS"]
developers: ["F. del Pozo"]
first_released: "1995"
date_basis: "sourced"
registry_ids:
  just_solve: "PCX2EXE (F. del Pozo)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pcx2exeFDelPozo"]
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering"]
---

# PCX2EXE (F. del Pozo)

PCX2EXE is a DOS utility that converts a [PCX](../p/pcx.md) image file to an [EXE](https://fileformats.archiveteam.org/wiki/MS-DOS_EXE) file that, when executed, displays the image. It was developed by F. del Pozo. The software, and all known information about it, is in Spanish.

Only 256-color 320x200 images are supported.

## How to recognise it

In a generated file, the viewer code seems to be entirely contained in the 72 bytes starting at offset 512. The first 16 are:
 b4 00 b0 13 cd 10 b4 10 b0 12 bb 00 00 b9 05 00

Names other tools give it: `PCX2EXE (F. del Pozo)`.

## Versions and variants

Only version 1.0 beta is known.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| dosEXEScreenshot (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- PCX2EXE v1.0β: [Discos PCManía](https://archive.org/details/PCMCDS) → PCMania CD31.iso → SHAREWAR/VARIOS/FPS/PCX2EXE/PCX2EXE.EXE

## Documentation

None found yet.

## Samples

- [dexvert samples: pcx2exeFDelPozo](https://sembiance.com/fileFormatSamples/image/pcx2exeFDelPozo/)

## Original software

- PCX2EXE 1.0 beta; DOS; full program
- Best starting point available: a program that writes it

## Related formats

- [PCX](../p/pcx.md): what it converts from

## Technical specification

Not written yet.

## Open questions and notes

- Where the pixels and palette sit in the file has not been written down.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PCX2EXE_(F._del_Pozo)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PCX2EXE_(F._del_Pozo)), CC0
- [dexvert: `src/format/image/pcx2exeFDelPozo.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pcx2exeFDelPozo.js)
