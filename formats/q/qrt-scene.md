---
id: qrt-scene
name: "QRT scene"
also_known_as: ["Quick Ray Tracer scene"]
kinds: ["3D model or scene"]
extensions: ["qrt"]
mime_types: []
platforms: ["Amiga", "DOS", "Unix"]
developers: ["Steve Koren"]
first_released: "<=1989"
date_basis: "sourced limit: the program and its papers are copyright 1988 and 1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# QRT scene

Scenes for QRT (Quick Ray Tracer), a free ray tracer by Steve Koren. A scene is a text file with commands and named values, in any order.

## How to recognise it

A text file without a signature. Every scene has the commands `FILE_NAME` and `OBSERVER`. Other typical words are `SKY`, `LAMP` and `PARALLELOGRAM`, each with its values in round brackets, such as `SPHERE ( loc = (0, 0, 0), radius = 10 )`. Comments stand in braces.

The ending `.qrt` is also used for the [pictures of the same program](../q/qrt-ray-tracer-bitmap.md).

## Versions and variants

| Version | Change |
|---|---|
| 1.5 | `FIRST_SCAN` and `LAST_SCAN` are out of use; the size of the picture is set in `DEFAULT`; the angle of view no longer depends on the size of the picture |

The papers have additions for the versions 1.1 to 1.5.

## What opens it

| Program | What it does |
|---|---|
| QRT | reads; the original program |

This comes from the maker's papers. No files have been opened to test it.

## Documentation

- [LANGUAGE.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FQRT%2FLANGUAGE.TXT): "QRT Language Reference", all commands, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [CFG.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FQRT%2FCFG.TXT): the grammar, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [USERMAN.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FQRT%2FUSERMAN.TXT) and [TECHMAN.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FQRT%2FTECHMAN.TXT): user's and technical manual, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [SPECIFIC.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FQRT%2FSPECIFIC.TXT): endings and use on each computer, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [ADDEND15.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FQRT%2FADDEND15.TXT): what is new in version 1.5, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [SAMPLES.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FQRT%2FSAMPLES.TXT): scenes for version 1.4 and later, all in one text file, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

- [QRT source code](http://www.programmersheaven.com/download/14195/download.aspx) (RAYSRC.ZIP). It was not opened for this page

## Related formats

- [QRT Ray Tracer bitmap](../q/qrt-ray-tracer-bitmap.md): the pictures made from these scenes
- [DKBTrace scene](../d/dkbtrace-scene.md): scenes of another ray tracer that writes the same pictures

## Technical specification

A command is a word, then `=` and a value, or a list `name = value` in round brackets. Places, directions and colours are three numbers in round brackets. Colours run from 0 to 1.

| Command | Contents |
|---|---|
| `SKY` | `zenith` and `horiz`, two colours, and `dither` |
| `FOC_LENGTH` | focal length, as for a 35 mm camera; 50 if missing |
| `FILE_NAME` | name of the picture to write; needed |
| `OBSERVER` | `loc` the eye, `lookat` the point looked at, `up` (0, 1, 0 if missing); needed |
| `LAMP` | `loc`, `dist` within which the light is full, `amb` its colour, `radius` (not used) |
| `SPHERE` | `loc`, `radius` |
| `PARALLELOGRAM`, `TRIANGLE` | `loc` and two sides `v1`, `v2` |
| `RING` | the same, with the inner radius `rad_1` and the outer radius `rad_2` |
| `QUADRATIC` | a x² + b y² + c z² = d, with `xmin`, `xmax` and so on as limits |
| `PATTERN` | `name`, `x_size`, `y_size`, and shapes `RECTANGLE`, `CIRCLE` or `POLYGON`; repeated over an object |
| `BEGIN_BBOX`, `END_BBOX` | objects within a common box, to save time |
| `BEGIN_INSTANCES`, `END_INSTANCES`, `INSTANCE_OF` | a named group, and a copy of it |
| `DEFAULT` | values for everything that follows, and the size of the picture |

An object can also have `amb`, `diff`, `trans`, `density` and `mirror` (colours), `index` (refraction), `sreflect` and `reflect` (highlights), `dither`, `name`, `pattern` (a pattern to lay on) and `remove` (a pattern to cut out). There is no command for the ground: the author suggests a large parallelogram.

## Open questions and notes

- Which version came out in 1988 is not said in the papers.

## Sources

- Date: [README.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FQRT%2FREADME.TXT)
- [LANGUAGE.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FQRT%2FLANGUAGE.TXT)
- [USERMAN.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FQRT%2FUSERMAN.TXT)
- [TECHMAN.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FQRT%2FTECHMAN.TXT)
- [SPECIFIC.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FQRT%2FSPECIFIC.TXT)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
