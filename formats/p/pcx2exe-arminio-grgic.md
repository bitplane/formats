---
id: pcx2exe-arminio-grgic
name: "PCX2EXE (Arminio Grgic)"
also_known_as: []
kinds: ["raster"]
extensions: ["exe"]
mime_types: []
platforms: ["DOS"]
developers: ["Arminio Grgic, M&G Software"]
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "PCX2EXE (Arminio Grgic)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pcx2exeArminioGrgic"]
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering"]
---

# PCX2EXE (Arminio Grgic)

PCX2EXE is a DOS utility that converts a [PCX](../p/pcx.md) image file to an [EXE](https://fileformats.archiveteam.org/wiki/MS-DOS_EXE) file that, when executed, displays the image. It was developed Arminio Grgic and M&G Software. The documentation is apparently in Croatian or Bosnian.

This article is based on version 1.0β, the only known version.

PCX2EXE only supports PCX files that are exactly 320x200, 256-color.

An [ANSI Art](../a/ansi-art.md)-like image can also be included in the file, to be printed to the screen as the viewer ends.

## How to recognise it

Undetermined. The first 7168 bytes of a generated EXE file are probably always the same, but most of that is compressed, or is common to many LZEXE-compressed files. There is some non-compressed, PCX2EXE-specific, code at the entry point (offset 7088) (refer to [MS-DOS EXE](https://fileformats.archiveteam.org/wiki/MS-DOS_EXE)), which might be useful for fingerprinting.

Names other tools give it: `16bit DOS PCX2EXE (Arminio Grgic)`, `PCX2EXE (Arminio Grgic)`.

TrID's definition, made from 7 files, matches the first 32 bytes: `4D 5A 00 00 0F 00 00 00 02 00 34 06 34 A6 4C 02 80` and so on.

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

- [PCX2EXE v1.0β](https://www.sac.sk/download/graph/pcx2exe.zip)

## Documentation

### More links

- [Website](https://web.archive.org/web/19990203173241/http://www.geocities.com/SiliconValley/Way/9629/dl.htm) (archived)

## Samples

- [dexvert samples: pcx2exeArminioGrgic](https://sembiance.com/fileFormatSamples/image/pcx2exeArminioGrgic/)

## Original software

- [PCX2EXE 1.0 beta](https://www.sac.sk/download/graph/pcx2exe.zip), DOS

## Related formats

- [PCX](../p/pcx.md): what it converts from

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

The generated files are compressed with a hacked variant of [LZEXE](https://fileformats.archiveteam.org/wiki/LZEXE) format.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PCX2EXE_(Arminio_Grgic)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PCX2EXE_(Arminio_Grgic)), CC0
- [dexvert: `src/format/image/pcx2exeArminioGrgic.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pcx2exeArminioGrgic.js)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (16bit DOS PCX2EXE (Arminio Grgic) Executable)
