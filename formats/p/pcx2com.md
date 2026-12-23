---
id: pcx2com
name: "PCX2COM"
also_known_as: []
kinds: ["raster"]
extensions: ["com"]
mime_types: []
platforms: ["DOS"]
developers: ["\"Dr.Destiny\""]
first_released: "1997?"
date_basis: "sourced"
registry_ids:
  just_solve: "PCX2COM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pcx2com"]
opened_by: "open tool"
status: researched
needs: []
---

# PCX2COM

PCX2COM is a DOS utility that converts a [PCX](../p/pcx.md) image file to a [COM](https://fileformats.archiveteam.org/wiki/DOS_executable_(.com)) file that, when executed, displays the image. It was developed by "Dr.Destiny" (contact: Pavel Kanzelsberger ml.).

It only supports images that are exactly 320x200 pixels, 256 colors.

## How to recognise it

The first 152 bytes of the generated COM file are probably always the same.

Some of these bytes are an obfuscated (XOR 0x80) text message. For example, the following bytes at offset 104 decode to "Self PCX Viewer, Dr.Destiny":

 d3 e5 ec e6 a0 d0 c3 d8 a0 d6 e9 e5 f7 e5 f2 ac 
 a0 c4 f2 ae c4 e5 f3 f4 e9 ee f9

Names other tools give it: `16bit COM executable PCX2COM`, `deark: pcx2com`.

## Versions and variants

Only version 1.0 is known.

## What opens it

| Program | What it does |
|---|---|
| deark | reads; writes the picture out as PCX |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [PCX2COM v1.0](https://www.sac.sk/download/graph/pcx2com.zip)

## Documentation

None found yet.

## Samples

- [dexvert samples: pcx2com](https://sembiance.com/fileFormatSamples/image/pcx2com/)

## Original software

- [PCX2COM 1.0](https://www.sac.sk/download/graph/pcx2com.zip), DOS

## Related formats

- [PCX](../p/pcx.md): the pixels inside use the same compression

## Technical specification

The file is a small DOS program followed by the picture. The 256-colour palette is at byte 152, three bytes per colour with values from 0 to 63. PCX-compressed pixels start at byte 920, and the file ends with the byte `0C`. From [deark: `modules/pcx.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/pcx.c#L831).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PCX2COM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PCX2COM), CC0
- [deark: `modules/pcx.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/pcx.c)
