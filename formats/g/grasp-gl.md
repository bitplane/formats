---
id: grasp-gl
name: "GRASP GL"
also_known_as: []
kinds: ["animation"]
extensions: ["gl"]
mime_types: []
platforms: ["DOS", "Amiga"]
developers: ["Doug Wolfgram", "John Bridges"]
first_released: "~1986"
date_basis: "estimate, with a sourced limit of <=1986"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["grasp"]
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# GRASP GL

GL is the animation format of GRASP, the first multimedia program for the IBM PC. A `.gl` file is a collection of pictures, fonts and a script that tells how to show them.

## How to recognise it

Extension `.gl`. There is no signature. Files for the Amiga begin with `41 47 01 00` (deark).

Names other tools give it: `GRASP animation`, `GRASP GL`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.10c | September 1986 | | [Wikipedia: Graphics Animation System for Professionals](https://en.wikipedia.org/wiki/Graphics_Animation_System_for_Professionals) |
| 2.0 | 1987 | no longer shareware | [Wikipedia: Graphics Animation System for Professionals](https://en.wikipedia.org/wiki/Graphics_Animation_System_for_Professionals) |
| 4.0 | February 1991 | can use FLI and FLC films | [Wikipedia: Graphics Animation System for Professionals](https://en.wikipedia.org/wiki/Graphics_Animation_System_for_Professionals) |
| MultiMedia GRASP 1.0 | June 1993 | true colour | [Wikipedia: Graphics Animation System for Professionals](https://en.wikipedia.org/wiki/Graphics_Animation_System_for_Professionals) |

These are versions of the program.

## What opens it

| Program | What it does |
|---|---|
| deark | takes the pictures, fonts and scripts out; does not play the animation |
| vibe2avi (AI-written decoder in dexvert) | makes a film |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: GRASP](https://en.wikipedia.org/wiki/Graphics_Animation_System_for_Professionals)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [GRASP difference file (DFF)](../g/grasp-dff.md): films made of the differences between pictures
- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md): used by later versions

## Technical specification

From deark: little-endian on the PC. A 2-byte length of the list, then 17 bytes for each file: where it starts and its name (13 bytes). Each file has its length (4 bytes) in front.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Graphics_Animation_System_for_Professionals>
- [dexvert: `src/format/video/grasp.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/video/grasp.js)
- [deark: `modules/grasp.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/grasp.c)
- [Wikipedia: Graphics Animation System for Professionals](https://en.wikipedia.org/wiki/Graphics_Animation_System_for_Professionals)
