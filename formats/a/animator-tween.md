---
id: animator-tween
name: "Animator Pro tween (TWE)"
also_known_as: []
kinds: ["vector", "animation"]
extensions: ["twe"]
mime_types: []
platforms: ["DOS"]
developers: ["Yost Group", "Autodesk"]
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
needs: ["date"]
---

# Animator Pro tween (TWE)

Two shapes and the links between their points, from Autodesk Animator Pro. The program draws the steps that turn the first shape into the second.

## How to recognise it

The first bytes are `95 19 00 00 02 00 00 00`, followed by 8 zero bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Animator Pro](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/tweenhi.c) (C) | the program itself, whose source was released: reads and writes the files and draws the steps between |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Animator Pro File Formats](https://github.com/AnimatorPro/docs/blob/8c6c59c41c4a33601e02a59c34dc0609ca2ff09b/text/pro/PJFILES2.rtf): the makers' text, section "TWE - Tween Data Files"
- [`tweenhi.c`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/tweenhi.c), [`tween.h`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/inc/tween.h) and [`tweenlo.c`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/tweenlo.c) in the source of Animator Pro

## Samples

Two small files stand beside the source: [`TESTTWEE.TWE`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/TESTTWEE.TWE) and [`6STAR12.TWE`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/6STAR12.TWE)

## Original software

- [Source of Animator Pro](https://github.com/AnimatorPro/Animator-Pro/blob/b1e3c5abcdaa757bdd758975e83cf088b4290b06/README.markdown)
- [Animator Pro 1.3a](https://archive.org/details/aa-13a), DOS, five disks. Not opened for this page

## Related formats

- [Autodesk Animator polygon (PLY)](../a/animator-polygon.md): the layout of each of the two shapes
- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md): the animations that the program makes from them

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | mark, 1995h |
| 2 | 2 | version, 0 |
| 4 | 4 | number of shapes, always 2 |
| 8 | 8 | 0 |
| 16 | 4 | number of links |

The links come next, 8 bytes each: the number of a point in the first shape and the number of a point in the second, 4 bytes each. The program counts points from 0, and the first link it makes is always 0 to 0. For closed shapes it turns the lists of points round until this is so.

After the links come the first shape and then the second. Each is a whole [polygon file](../a/animator-polygon.md) with its head of 8 bytes.

## Open questions and notes

- The makers' text says that the head has 8 bytes, but its own table and the source give 20.
- The text explains a link of 2 and 7 as the second and the seventh point. In the source these are the third and the eighth, since it counts from 0.
- The two files beside the source weren't opened for this page.

## Sources

- Date: no source
- [Animator Pro File Formats](https://github.com/AnimatorPro/docs/blob/8c6c59c41c4a33601e02a59c34dc0609ca2ff09b/text/pro/PJFILES2.rtf)
- [`tweenhi.c`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/tweenhi.c)
- [`tween.h`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/inc/tween.h)
- [`tweenlo.c`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/tweenlo.c)
