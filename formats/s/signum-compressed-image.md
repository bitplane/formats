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
status: draft
needs: ["date", "versions"]
---

# Signum! Compressed Image (IMC)

This file format is used for the images that are embedded into Signum! 1/2 documents.

## How to recognise it

Names other tools give it: `Signum! bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: unpacks the two-tone picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Signum! Document Toolbox](https://github.com/Xiphoseer/sdo-tool)
- [wuimg](https://codeberg.org/kaleido/wuimg)

## Documentation

- [Reverse engineered bimc0002 spec](https://xiphoseer.github.io/sdo-tool/format-bimc.html)

## Samples

- [dexvert samples: signumBitmap](https://sembiance.com/fileFormatSamples/image/signumBitmap/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Signum!_Compressed_Image_(IMC)), CC0
- [wuimg: `src/lib/signum.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/signum.c)
