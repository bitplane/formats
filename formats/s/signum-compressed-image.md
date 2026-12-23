---
id: signum-compressed-image
name: "Signum! Compressed Image (IMC)"
also_known_as: []
kinds: ["raster"]
extensions: ["imc", "pac"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "~1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Signum! Compressed Image (IMC)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["signumBitmap"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Signum! Compressed Image (IMC)

This file format is used for the images that are embedded into Signum! 1/2 documents.

## How to recognise it

Files start with `bimc0002`.

## Versions and variants

Only `bimc0002` is described in the sources read.

## What opens it

| Program | What it does |
|---|---|
| wuimg | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Signum! Document Toolbox](https://github.com/Xiphoseer/sdo-tool)

## Documentation

- [The Signum! image format (IMC)](https://github.com/Xiphoseer/sdo-tool/blob/main/docs/formats/bimc.md), worked out by the sdo-tool project

## Samples

- [dexvert samples: signumBitmap](https://sembiance.com/fileFormatSamples/image/signumBitmap/)

## Original software

None recorded yet.

## Related formats

- [Signum! CDI image](../s/signum-cdi-image.md): another picture kind with the same name

## Technical specification

Black and white, 1 for black. The header has the packed size, the width and height, the number of blocks and the lengths of two data streams. The picture is cut into blocks of 16x16 pixels. A stream of bits says which blocks are empty and how each other one is stored. A stream of bytes holds the pixels. Some blocks store only the difference from the rows above. A last step can mix a pattern into the whole picture.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Signum!_Compressed_Image_(IMC)), CC0
- [wuimg: `src/lib/signum.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/signum.c)
