---
id: dbw-uray-scene
name: "DBW_uRay scene"
also_known_as: ["uRay", "Microray", "DBW_Render (related)"]
kinds: ["3D model or scene"]
extensions: ["dat"]
mime_types: []
platforms: []
developers: ["David B. Wecker"]
first_released: "<=1988"
date_basis: "sourced limit: the copyright year in the source code"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# DBW_uRay scene

DBW_uRay, also "microray", is a small ray tracer by David Wecker, a cut-down version of his DBW_Render. Its scenes are text files with one command per line.

## How to recognise it

Text with words in capitals at the start of the lines, such as `DEPTH`, `COLS`, `ROWS`, `GROUND`, `ATTRIBUTES` and `SPHERE`. There is no signature.

## Versions and variants

None recorded.

## What opens it

No program that opens these files today was found.

## Documentation

- [Description in the Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/uray/egff.htm)
- [MICRORAY.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FURAY%2FMICRORAY.TXT): the author's text, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [URAY.DAT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FURAY%2FURAY.DAT), the scene that comes with the program, on the companion CD of the Encyclopedia of Graphics File Formats, 1996. It was not opened

## Original software

The Ray Tracing News of 1990 and 1991 lists the program among ray tracers that were free at the time. Its source code of 1988, in C, is on the companion CD of the Encyclopedia of Graphics File Formats, 1996. The files:

- [URAY.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FURAY%2FURAY.C), [URAY.H](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FURAY%2FURAY.H), [TRACE.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FURAY%2FTRACE.C), [INTERSEC.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FURAY%2FINTERSEC.C), [TEXTURE.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FURAY%2FTEXTURE.C), [EXTENT.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FURAY%2FEXTENT.C), [SUPPORT.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FURAY%2FSUPPORT.C), [OUTPUT.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FURAY%2FOUTPUT.C), [DISPLAY.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FURAY%2FDISPLAY.C), [RANDOM.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FURAY%2FRANDOM.C), [RKM.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FURAY%2FRKM.C)

## Related formats

None known.

## Technical specification

| Command | Meaning |
|---|---|
| `DEPTH` | how often a ray may be mirrored or bent |
| `COLS`, `ROWS` | size of the picture |
| `START`, `END` | first and last line to compute |
| `BPP` | bits per pixel of the result, 12 or 24 |
| `AOV`, `ASPECT` | angle of view, and ratio of the sides |
| `NEAR`, `FAR` | colours of the sky, near and far |
| `GROUND` | colour of the ground |
| `BASE` | smallest amount of light |
| `WAVES n` | n waves, each with a place, height, phase, length and damping |
| `ATTRIBUTES n` | n surfaces, see below |
| `SPHERE`, `QUAD`, `TRIANGLE`, `RING` | the objects, each with the number of its surface |

A surface has a colour (red, green, blue), the shares of diffuse, mirrored and passing light, an index of refraction, the share of own light and its range, a value for fuzziness, a wave and a texture. Textures: 0 none, 1 checks, 2 mottled, 3, 4 and 5 a blend from one colour to another along x, y or z.

## Open questions and notes

The names of the values were taken from one description. The order of the numbers was not compared with the program's source, so the exact order of the numbers is not given here.

## Sources

- [Ray Tracing News, volume 3, number 4, October 1990](https://github.com/erich666/RayTracingNews/blob/4098669809ad88cc09edd087ae8b6cedb5a6ceca/text/RTNv3n4.txt)
- [Ray Tracing News, volume 4, number 1, March 1991](https://github.com/erich666/RayTracingNews/blob/4098669809ad88cc09edd087ae8b6cedb5a6ceca/text/RTNv4n1.txt)
- [Description in the Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/uray/egff.htm)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
