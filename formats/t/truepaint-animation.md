---
id: truepaint-animation
name: "TruePaint animation (TPA)"
also_known_as: ["TPA"]
kinds: ["animation"]
extensions: ["tpa"]
mime_types: []
platforms: ["Atari Falcon", "Atari TT", "Atari ST"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "no known tool"
status: researched
needs: ["date", "developer", "samples", "original software", "specification"]
---

# TruePaint animation (TPA)

Animations of the painting program TruePaint for Atari computers. Only the first frame is understood.

## How to recognise it

The file starts with `TPA` and a byte 0. The two bytes after that are 1 and 0.

## Versions and variants

None recorded.

## What opens it

None known.

## Documentation

- [Description on the Atari-Forum wiki](https://temlib.org/AtariForumWiki/index.php?title=TruePaint_Animation_file_format&action=raw)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Prism Paint](../p/prism-paint.md): its still pictures are close to those of TruePaint

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `TPA` and a byte 0 |
| 4 | 2 | version, 0x0100 |
| 6 | 2 | number of colours n, or 0 for no palette |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 | number of planes |
| 14 | 2 | packing, always 0 |
| 16 | 4 | size of a whole frame in bytes, with the width rounded up to a multiple of 16 |
| 20 | 104 | 0 |
| 124 | 2 | speed |
| 126 | 2 | length of the film, not always the number of frames |
| 128 | 6 × n | palette: red, green and blue as numbers of 2 bytes from 0 to 1000 |

The first frame follows, a whole picture as it is in the memory of the screen. Then comes each further frame with its size (4 bytes) in front. What is in these frames isn't known.

## Open questions and notes

- The page rests on one description.
- The colours are in the order of VDI, the graphics part of the system, which isn't the order of the hardware.

## Sources

- Date: no source
- [Description on the Atari-Forum wiki](https://temlib.org/AtariForumWiki/index.php?title=TruePaint_Animation_file_format&action=raw)
