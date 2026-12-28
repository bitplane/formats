---
id: beam-software-siff-image
name: "Beam Software SIFF image"
also_known_as: ["PIM", "PXAN"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["pim"]
mime_types: []
platforms: []
developers: ["Beam Software"]
first_released: "?1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["beamSoftwareSIFFImage"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Beam Software SIFF image

A still or moving picture from PC games by Beam Software. SIFF is the company's container for pictures, sound and video.

## How to recognise it

The file starts with `SIFF`, and `PXANAHDR` follows at offset 8. The extension is `.pim`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Still picture | not found | Kind 1 in the header | [wuimg](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/siff.c) |
| Animation | not found | Kind 3; a list of frame sizes comes before the pixels | as above |

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: stills; of an animation only the first frame |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MultimediaWiki: SIFF](https://wiki.multimedia.cx/index.php/SIFF)
- [wuimg: `siff.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/siff.c)

## Samples

- [dexvert samples: beamSoftwareSIFFImage](https://sembiance.com/fileFormatSamples/image/beamSoftwareSIFFImage/)

## Original software

- [KKND: Krush Kill 'n Destroy, demo](https://archive.org/details/kknd-demo), Beam Software, 1997
- [KKND Xtreme, demo](https://archive.org/details/KKNDXT), 1997
- [Dethkarz, demo](https://archive.org/details/DETHKARZ), 1998

None of them was opened for this page.

## Related formats

- [ILBM](../i/ilbm.md): the model for the container

## Technical specification

From wuimg's source. The file is made of chunks with a four-letter name and a big-endian length. All other numbers are little-endian. `AHDR` has 32 bytes: the kind at offset 1, then width, height, number of frames and number of colours, 2 bytes each. `CMAP` is the palette, 3 bytes for each colour. `BODY` holds the pixels, one byte each, packed as runs.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [wuimg: `src/lib/siff.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/siff.c)
- [wuimg: `siff.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/siff.c)
- [MultimediaWiki: SIFF](https://wiki.multimedia.cx/index.php/SIFF)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Beam Software SIFF sprite/image`
