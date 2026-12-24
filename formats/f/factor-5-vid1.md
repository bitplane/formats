---
id: factor-5-vid1
name: "Factor 5 VID1"
also_known_as: ["VID1"]
kinds: ["video"]
extensions: ["vid"]
mime_types: []
platforms: ["GameCube", "Xbox", "PlayStation 2"]
developers: ["Factor 5"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "none known"
status: researched
needs: ["date", "samples", "original software", "official document"]
---

# Factor 5 VID1

A film file of games that use tools by Factor 5. The file is a chain of chunks. The pictures are packed in a way of its own that is close to MPEG-4.

## How to recognise it

The letters `VID1` or, turned around, `1DIV` at the start.

## Versions and variants

- `VID1`: numbers with the high byte first (GameCube)
- `1DIV`: numbers with the low byte first, names turned around (Xbox)

## What opens it

| Program | What it does |
|---|---|
| [vgmstream](https://vgmstream.org/) | plays the sound only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PNGCrushCS, [`vid1-container-spec.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/vid1-container-spec.md): description, also from librempeg and vgmstream

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `VID1` |
| 4 | 4 | place of `HEAD` |

**`HEAD`:** name, size with this head, 4 more bytes, then chunks with name (4), size with name and size (4) and data. A name of 0 is filling.

**`VIDH`** in `HEAD`, counted from the name: width (2) at 12, height (2) at 14, number of pictures (4) at 16, pictures in a second (2) at 26 above and (2) at 28 below the line.

**`AUDH`** in `HEAD`, counted from the name: packing (4) at 12, samples in a second (4) at 16, channels (1) at 20. The packing is `PC16` plain, `XAPM` ADPCM of the Xbox, `APCM` ADPCM of the GameCube with 32 bytes of settings for each channel from 22 on, or `VAUD` Vorbis.

**`FRAM`** follows for each picture: 32 bytes of head, whose size covers all of it, then chunks:

- `VIDD`: name, size, 6 bytes, packed picture
- `AUDD`: name, size, 4 bytes, size of the sound (4), sound

A name of 0 ends the file.

How the pictures are packed isn't described here.

## Open questions and notes

- No open reader for the pictures was found in the sources above. The description says that librempeg calls them MPEG-2, which is wrong.

## Sources

- Date: no source
- [`vid1-container-spec.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/vid1-container-spec.md)
