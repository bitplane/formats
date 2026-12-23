---
id: jgf5-image-format
name: "JGF5 (image format)"
also_known_as: []
kinds: ["raster"]
extensions: ["tga"]
mime_types: []
platforms: []
developers: ["GMM Entertainment"]
first_released: "<=2002"
date_basis: "sourced"
registry_ids:
  just_solve: "JGF5 (image format)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# JGF5 (image format)

JGF5 is the signature of a compressed raster graphics format used in two software products by GMM Entertainment: Blood & Lace, and All Tracks.

For more information, see the related format [JFX1 (compressed file)](https://fileformats.archiveteam.org/wiki/JFX1_(compressed_file)).

## How to recognise it

Files start with ASCII "`JGF5`".

## Versions and variants

Only one layout is known.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture, including transparency; refuses files that are not 32 bits per pixel |
| [bl_unpack.c](https://nihav.org/bl_unpack.c) (C, Kostya, 2026) | unpacks Blood & Lace files and turns JGF5 pictures into TGA |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Blood & Lace unpacker](https://codecs.multimedia.cx/2026/01/blood-lace-unpacker/), a short article about the reader
- No published specification; the layout below comes from deark's source.

## Samples

- [dexvert samples: bloodLaceCompressedTGA](https://sembiance.com/fileFormatSamples/image/bloodLaceCompressedTGA/)

## Original software

None recorded yet.

## Related formats

- [JFX1 (compressed file)](https://fileformats.archiveteam.org/wiki/JFX1_(compressed_file)): the same game's general compressed file
- [TGA](../t/tga.md): shares the extension, but not the layout

## Technical specification

Little-endian 32-bit numbers:

| Offset | Field |
|---|---|
| 0 | `JGF5`; deark does not explain the bytes up to 12 |
| 12 | width |
| 16 | height |
| 20 | unpacked size, always width × height × 4 |
| 24 | packed size |
| 28 | packed pixels |

The pixels are packed with LHA's `-lh1-` method. Unpacked, they are 4 bytes each in the order blue, green, red, alpha, from top to bottom. The colours look as if they were already multiplied by alpha, but deark's author isn't sure.

## Open questions and notes

- What bytes 4–11 hold is not known.
- dexvert's author reported about 1,200 of these files in the Discmaster collection (comment on the article above).

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JGF5_(image_format)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JGF5_(image_format)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c), JGF5 section
- <https://codecs.multimedia.cx/2026/01/blood-lace-unpacker/>
