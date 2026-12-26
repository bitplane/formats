---
id: iff-anbm-animated-bitmap
name: "ANBM (IFF animated bitmap)"
also_known_as: ["Deluxe Video animated bitmap", "Framer animation"]
kinds: ["animation"]
extensions: []
mime_types: []
platforms: ["Amiga"]
developers: ["Mike Posehn", "Tom Case", "Electronic Arts"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "software that opens it", "samples", "original software"]
---

# ANBM (IFF animated bitmap)

Small moving figures for Deluxe Video on the Amiga, and for its helper Framer. Deluxe Video moves them in front of a background picture. The author calls it a private format from a time when IFF was new, and hoped that a better one would follow.

## How to recognise it

An IFF file of the kind `ANBM`. The first part is `FSQN`, then a `LIST` of `ILBM` pictures follows.

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| Deluxe Video (Amiga) | the program that the format was made for |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Mike Posehn: [ANBM IFF Animated Bitmap](https://wiki.amigaos.net/wiki/ANBM_IFF_Animated_Bitmap), in the AmigaOS documentation

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [ILBM](../i/ilbm.md): the format of each picture
- [IFF ANIM](../i/iff-anim.md): the usual animation format of the Amiga
- [IFF FILM](../m/murder-film.md): also a `LIST` of pictures, with sound

## Technical specification

As in every IFF file the high byte comes first. All frames have the same size and the same number of planes.

1. `FSQN`, in what order the frames are shown
2. `LIST` of the kind `ILBM`:
   - `PROP` with `BMHD` (size and planes) and `CMAP` (colours), which count for all frames
   - for each frame a `FORM ILBM` with only a `BODY`

**`FSQN`** has 88 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of frames in the sequence |
| 2 | 4 | time between two frames, in jiffies |
| 6 | 2 | flags: 1 runs from the first to the last and starts again, 2 runs to the last and back |
| 8 | 80 | the sequence as text |

In the sequence the first picture in the file is `a`, the second `b`, and so on up to `z`. With one of the two flags the sequence isn't used.

## Open questions and notes

- This rests on the author's text alone. No reader was found.
- The text doesn't say how long a jiffy is.
- The page of the wiki is short on the first part: it lists `ANBM` at the top without a word on the size and the `FORM` around it.

## Sources

- Date: no source
- [ANBM IFF Animated Bitmap](https://wiki.amigaos.net/wiki/ANBM_IFF_Animated_Bitmap)
