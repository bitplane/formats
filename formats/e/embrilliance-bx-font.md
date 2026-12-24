---
id: embrilliance-bx-font
name: "Embrilliance BX font"
also_known_as: ["BX"]
kinds: ["vector"]
extensions: ["bx"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["BriTon Leap"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# Embrilliance BX font

Lettering for the Embrilliance embroidery programs, sold by many shops. A file is dropped on the program, which then has the letters as a font. There are two kinds: letters as shapes that are stitched anew at each size, and letters as finished stitches.

## How to recognise it

It starts with `BX001IDMDTL`, by [TrID](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28bx%29%20%28application_octet-stream%29%20BX%20Embrilliance%20font.yaml).

## Versions and variants

| Kind | What it holds |
|---|---|
| Shapes | columns, borders, runs, motifs, fillings, appliqué and guide lines, made in Embrilliance StitchArtist |
| Stitches | each letter as stored stitches, often taken from a machine file |

ThreadReady looked at 653 fonts and found 328 of the first kind and 325 of the second.

## What opens it

| Program | What it does |
|---|---|
| [Embrilliance](https://embrilliance.com/express) | installs and uses it; the free Express mode does too |
| ThreadReady | turns it into its own Open Embroidery Format, by its own document |

No open reader was found. The writer of pyembroidery [looked into it in 2022](https://github.com/EmbroidePy/pyembroidery/issues/150) and got no further than the outer parts.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ThreadReady: the `bx` drawing model](https://github.com/LambdaCoffieLLC/open-embroidery-format/blob/4cd711bc166d4be9286d813e8504a1fdb78c9422/spec/models/bx.md) (2026): what is in a font, member by member, but not how it is stored
- [pyembroidery issue 150](https://github.com/EmbroidePy/pyembroidery/issues/150)

## Samples

- [Embrilliance's list of font sellers](https://embrilliance.com/bxlist); some give fonts away. The fonts are sold goods and may not be passed on

## Original software

- [Embrilliance Express](https://embrilliance.com/express), free, for Windows and Mac

## Related formats

- [Embrilliance BE](../e/embrilliance-be-design.md): the design file, said to be built in the same way

## Technical specification

The bytes aren't described anywhere we found. What is known of them:

- After the mark comes a readable part with the letters and the copyright, then a thin table, something like a picture, a long part that looks packed or encrypted, and a table with entries named `Grp`. There is no zlib or gzip data in it. (pyembroidery issue)
- Shapes are lists of points in 32-bit floats inside named groups that start with `IDMDTL`. (ThreadReady)

By ThreadReady's document a font has:

| Part | Content |
|---|---|
| Settings | name, spacing of letters and words, height, default size, smallest and largest size, kerning, and a table from letters to drawings |
| Drawing | name of the letter, objects, thread colours with name, make and number |
| Object | its kind, points with curves and corners, holes, direction lines, start and end, and settings for density, compensation, underlay and ties |

Lengths are in tenths of a millimetre or in the units of the drawing.

## Open questions and notes

None recorded yet.

## Sources

- Date: not found
- [TrID definition for `.bx`](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28bx%29%20%28application_octet-stream%29%20BX%20Embrilliance%20font.yaml)
- [ThreadReady: the `bx` drawing model](https://github.com/LambdaCoffieLLC/open-embroidery-format/blob/4cd711bc166d4be9286d813e8504a1fdb78c9422/spec/models/bx.md)
- [pyembroidery issue 150](https://github.com/EmbroidePy/pyembroidery/issues/150)
